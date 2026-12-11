/**
 * Sigma.js v4 Style Evaluation System
 * ====================================
 *
 * Functions for resolving GraphicValue declarations to actual values.
 *
 * @module
 */
import { AbstractGraph, Attributes } from "graphology-types";

import { EdgeDisplayData, NodeDisplayData } from "../types";
import {
  AttributeBinding,
  BaseEdgeState,
  BaseGraphState,
  BaseNodeState,
  CategoricalAttributeBinding,
  DataPredicate,
  DirectAttributeBinding,
  GraphicValue,
  NumericalAttributeBinding,
  type StageInlineConditional,
  type StageInlineFunctionConditional,
  type StageStyleValue,
  StatePredicate,
  isAttributeBinding,
  isInlineDataConditional,
  isInlineFunctionConditional,
  isInlineStateConditional,
  isValueFunction,
} from "../types/styles";
import { resolveEasing } from "../utils";

/**
 * Type guard: checks if a binding has numerical range properties.
 */
function isNumericalBinding(binding: AttributeBinding<unknown>): binding is NumericalAttributeBinding {
  return "min" in binding || "max" in binding || "minValue" in binding || "maxValue" in binding || "easing" in binding;
}

/**
 * Type guard: checks if a binding has categorical dict property.
 */
function isCategoricalBinding<T>(binding: AttributeBinding<T>): binding is CategoricalAttributeBinding<T> {
  return "dict" in binding;
}

/*
 * Style declarations are compiled once into closures, so that evaluating them
 * for each item does not re-inspect the declaration's shape.
 */
type Resolver = (
  attributes: Attributes,
  state: object,
  graphState: object,
  graph: AbstractGraph,
  defaultValue: unknown,
) => unknown;
type Predicate<T> = (value: T) => boolean;

function compileStatePredicate(predicate: unknown): Predicate<object> {
  // String predicate: single flag name
  if (typeof predicate === "string") return (state) => (state as Record<string, unknown>)[predicate] === true;
  // Array predicate: all flags must be true (AND logic)
  if (Array.isArray(predicate))
    return (state) => predicate.every((flag) => (state as Record<string, unknown>)[flag] === true);
  // Object predicate: all specified values must match (AND logic)
  if (typeof predicate === "object" && predicate !== null) {
    const entries = Object.entries(predicate);
    return (state) => entries.every(([key, value]) => (state as Record<string, unknown>)[key] === value);
  }
  return () => false;
}

// Uses truthiness (not === true) since data attributes are arbitrary types, not strict booleans.
function compileDataPredicate(predicate: unknown): Predicate<Attributes> {
  if (typeof predicate === "string") return (attributes) => !!attributes[predicate];
  if (Array.isArray(predicate)) return (attributes) => predicate.every((key) => !!attributes[key]);
  if (typeof predicate === "object" && predicate !== null) {
    const entries = Object.entries(predicate);
    return (attributes) => entries.every(([key, value]) => attributes[key] === value);
  }
  return () => false;
}

/**
 * Evaluates a state predicate (shorthand form) against the current state.
 * For function predicates, use `when` in style rules or `InlineFunctionConditional` for inline values.
 *
 * @param predicate - The shorthand predicate to evaluate
 * @param state - The element's state (node or edge)
 * @returns Whether the predicate matches
 */
export function evaluateStatePredicate<S extends object = BaseNodeState>(
  predicate: StatePredicate<S>,
  state: S,
): boolean {
  return compileStatePredicate(predicate)(state);
}

/**
 * Evaluates a data predicate (shorthand form) against the item's graph attributes.
 * For function predicates, use `when` in style rules or `InlineFunctionConditional` for inline values.
 */
export function evaluateDataPredicate<A extends Attributes = Attributes>(
  predicate: DataPredicate<A>,
  attributes: A,
): boolean {
  return compileDataPredicate(predicate)(attributes);
}

/**
 * Compiles a numerical attribute binding with range mapping.
 */
function compileNumericalBinding(binding: NumericalAttributeBinding): Resolver {
  const { attribute, defaultValue, minValue: dataMin, maxValue: dataMax } = binding;
  // If no range mapping, return the raw value
  const mapsRange = binding.min !== undefined || binding.max !== undefined;
  const easingFn = resolveEasing(binding.easing);
  const flatValue = binding.min;
  const min = binding.min ?? 0;
  const max = binding.max ?? 1;

  return (attributes, _state, _graphState, _graph, fallback) => {
    const rawValue = attributes[attribute];
    if (rawValue === undefined) return defaultValue ?? fallback;

    const value = Number(rawValue);
    if (isNaN(value)) return defaultValue ?? fallback;
    if (!mapsRange) return value;

    // Get data range bounds (use provided or default to value itself)
    const minValue = dataMin ?? value;
    const maxValue = dataMax ?? value;

    // Avoid division by zero
    if (maxValue === minValue) return flatValue ?? value;

    // Normalize to 0-1 range, clamp, ease, and map to output range
    const t = Math.max(0, Math.min(1, (value - minValue) / (maxValue - minValue)));
    return min + easingFn(t) * (max - min);
  };
}

/**
 * Compiles an attribute binding (categorical dict, numerical range or direct).
 */
function compileAttributeBinding(binding: AttributeBinding<unknown>): Resolver {
  if (isCategoricalBinding(binding)) {
    const { attribute, dict, defaultValue } = binding;
    return (attributes, _state, _graphState, _graph, fallback) => {
      const value = attributes[attribute];
      if (value === undefined) return defaultValue ?? fallback;
      const key = String(value);
      return (key in dict ? dict[key] : defaultValue) ?? fallback;
    };
  }

  if (isNumericalBinding(binding)) return compileNumericalBinding(binding);

  const { attribute, defaultValue } = binding as DirectAttributeBinding<unknown>;
  return (attributes, _state, _graphState, _graph, fallback) => {
    const value = attributes[attribute];
    return (value === undefined ? defaultValue : value) ?? fallback;
  };
}

/**
 * Compiles a GraphicValue into a resolver. Handles all value types:
 * - Literal values (pass-through)
 * - Attribute bindings (direct, numerical range, categorical dict)
 * - Function values
 * - Inline conditionals
 */
function compileValue(value: unknown): Resolver {
  if (value === null || value === undefined) return (_a, _s, _gs, _g, fallback) => fallback;

  // Literal primitives
  if (typeof value !== "object" && typeof value !== "function") return () => value;

  if (isInlineFunctionConditional(value)) {
    const when = value.when as (a: Attributes, s: object, gs: object, g: AbstractGraph) => boolean;
    const then = compileValue(value.then);
    const otherwise = compileValue(value.else);
    return (a, s, gs, g, fallback) => (when(a, s, gs, g) ? then : otherwise)(a, s, gs, g, fallback);
  }

  if (isInlineStateConditional(value)) {
    const when = compileStatePredicate(value.whenState);
    const then = compileValue(value.then);
    const otherwise = compileValue(value.else);
    return (a, s, gs, g, fallback) => (when(s) ? then : otherwise)(a, s, gs, g, fallback);
  }

  if (isInlineDataConditional(value)) {
    const when = compileDataPredicate(value.whenData);
    const then = compileValue(value.then);
    const otherwise = compileValue(value.else);
    return (a, s, gs, g, fallback) => (when(a) ? then : otherwise)(a, s, gs, g, fallback);
  }

  if (isValueFunction(value)) {
    const fn = value as (a: Attributes, s: object, gs: object, g: AbstractGraph) => unknown;
    return (a, s, gs, g, fallback) => fn(a, s, gs, g) ?? fallback;
  }

  if (isAttributeBinding(value)) return compileAttributeBinding(value);

  return () => value;
}

/**
 * Resolves a GraphicValue to its actual value.
 *
 * This is the main entry point for style resolution. It handles all value types:
 * - Literal values (pass-through)
 * - Attribute bindings (direct, numerical range, categorical dict)
 * - Function values
 * - Inline conditionals
 */
export function resolveGraphicValue<
  A extends Attributes = Attributes,
  S extends BaseNodeState | BaseEdgeState = BaseNodeState,
  GS extends BaseGraphState = BaseGraphState,
  T = unknown,
>(value: GraphicValue<A, S, GS, T>, attributes: A, state: S, graphState: GS, graph: AbstractGraph, defaultValue: T): T {
  return compileValue(value)(attributes, state, graphState, graph, defaultValue) as T;
}

/**
 * Style dependency classification for optimization.
 * - "static": no rules depend on state at all
 * - "item-state": rules depend on item state (e.g. isHovered) but not graph state
 * - "graph-state": rules may depend on graph state (conservative for opaque functions)
 */
export type StyleDependency = "static" | "item-state" | "graph-state";

/**
 * Pre-computed metadata extracted from a style declaration.
 */
export interface StyleAnalysis {
  dependency: StyleDependency;
  // Position attribute names inferred from attribute bindings on x/y.
  // null when x/y are set via functions, conditionals, or not set at all.
  xAttribute: string | null;
  yAttribute: string | null;
  // True when x/y only come from direct bindings to xAttribute/yAttribute, so
  // that changing these attributes only moves nodes. Only used for nodes.
  positionsFromAttributes: boolean;
}

/**
 * Classifies the state dependency of a single property value.
 * Uses the same type guards as compileValue to stay in sync.
 */
function classifyValue(value: unknown): StyleDependency {
  if (value === null || value === undefined) return "static";
  // when: function → always graph-state regardless of branch dependencies
  if (isInlineFunctionConditional(value)) return "graph-state";
  if (isInlineStateConditional(value)) {
    // whenState shorthand predicates are always "item-state"
    const thenDep = classifyValue(value.then);
    const elseDep = value.else !== undefined ? classifyValue(value.else) : ("static" as StyleDependency);
    return worstDependency("item-state", worstDependency(thenDep, elseDep));
  }
  // whenData conditions only depend on attributes → "static" for the predicate itself
  if (isInlineDataConditional(value)) {
    const thenDep = classifyValue(value.then);
    const elseDep = value.else !== undefined ? classifyValue(value.else) : ("static" as StyleDependency);
    return worstDependency(thenDep, elseDep);
  }
  if (isValueFunction(value)) return "graph-state";
  if (isAttributeBinding(value)) return "static";
  return "static";
}

/**
 * Returns the "worst" (most conservative) of two dependency classifications.
 */
function worstDependency(a: StyleDependency, b: StyleDependency): StyleDependency {
  if (a === "graph-state" || b === "graph-state") return "graph-state";
  if (a === "item-state" || b === "item-state") return "item-state";
  return "static";
}

/**
 * Analyzes a style declaration to extract pre-computed metadata:
 * state dependency level, and position attribute names for x/y.
 */
export function analyzeStyleDeclaration(
  styleDeclaration: Record<string, unknown> | Record<string, unknown>[] | undefined,
): StyleAnalysis {
  const rules = !styleDeclaration ? [] : Array.isArray(styleDeclaration) ? styleDeclaration : [styleDeclaration];
  let dependency: StyleDependency = "static";
  let xAttribute: string | null = null;
  let yAttribute: string | null = null;
  let positionsFromAttributes = true;
  const setsPosition = (block: unknown) => !!block && typeof block === "object" && ("x" in block || "y" in block);

  for (const rule of rules) {
    if ("cases" in rule && Object.values(rule.cases as object).some(setsPosition)) positionsFromAttributes = false;
    if ("then" in rule && (setsPosition(rule.then) || setsPosition(rule.else))) positionsFromAttributes = false;

    // matchData/cases — depends on graph attributes only: classify branch values, predicate is "static"
    if ("matchData" in rule && "cases" in rule) {
      const cases = rule.cases as Record<string, Record<string, unknown>>;
      for (const branch of Object.values(cases)) {
        for (const value of Object.values(branch)) {
          dependency = worstDependency(dependency, classifyValue(value));
        }
      }
    }
    // matchState/cases — depends on item state: "item-state" + classify branch values
    else if ("matchState" in rule && "cases" in rule) {
      dependency = worstDependency(dependency, "item-state");
      const cases = rule.cases as Record<string, Record<string, unknown>>;
      for (const branch of Object.values(cases)) {
        for (const value of Object.values(branch)) {
          dependency = worstDependency(dependency, classifyValue(value));
        }
      }
    }
    // when: function conditional — always graph-state
    else if ("when" in rule && "then" in rule) {
      dependency = "graph-state";
    }
    // whenState conditional — shorthand predicate is always "item-state", classify branch values
    else if ("whenState" in rule) {
      dependency = worstDependency(dependency, "item-state");
      const thenObj = rule.then as Record<string, unknown> | undefined;
      if (thenObj && typeof thenObj === "object") {
        for (const value of Object.values(thenObj)) {
          dependency = worstDependency(dependency, classifyValue(value));
        }
      }
      const elseObj = rule.else as Record<string, unknown> | undefined;
      if (elseObj && typeof elseObj === "object") {
        for (const value of Object.values(elseObj)) {
          dependency = worstDependency(dependency, classifyValue(value));
        }
      }
    }
    // whenData conditional — predicate is "static", classify branch values only
    else if ("whenData" in rule) {
      const thenObj = rule.then as Record<string, unknown> | undefined;
      if (thenObj && typeof thenObj === "object") {
        for (const value of Object.values(thenObj)) {
          dependency = worstDependency(dependency, classifyValue(value));
        }
      }
      const elseObj = rule.else as Record<string, unknown> | undefined;
      if (elseObj && typeof elseObj === "object") {
        for (const value of Object.values(elseObj)) {
          dependency = worstDependency(dependency, classifyValue(value));
        }
      }
    } else {
      // Regular rule — check each property value and extract position bindings
      for (const [key, value] of Object.entries(rule)) {
        if (RULE_CONTROL_KEYS.has(key)) continue;
        dependency = worstDependency(dependency, classifyValue(value));

        // Extract position attribute names from direct bindings
        if ((key === "x" || key === "y") && isAttributeBinding(value)) {
          const attr = (value as DirectAttributeBinding<number>).attribute;
          const previous: string | null = key === "x" ? xAttribute : yAttribute;
          if (isNumericalBinding(value) || isCategoricalBinding(value) || (previous && previous !== attr))
            positionsFromAttributes = false;
          if (key === "x" && !xAttribute) xAttribute = attr;
          if (key === "y" && !yAttribute) yAttribute = attr;
        } else if (key === "x" || key === "y") {
          positionsFromAttributes = false;
        }
      }
    }
  }

  return {
    dependency,
    xAttribute,
    yAttribute,
    positionsFromAttributes: positionsFromAttributes && !!xAttribute && !!yAttribute,
  };
}

/**
 * Default field values for NodeDisplayData, applied at the start of each style evaluation.
 * Does not include x, y (from graph attributes) or highlighted (from node state).
 */
export const DEFAULT_NODE_DISPLAY_DATA: Omit<
  Required<NodeDisplayData>,
  "highlighted" | "x" | "y" | "labelBackgroundColor" | "labelBackgroundPadding" | "cursor" | "labelCursor"
> = {
  size: 10,
  color: "#666",
  opacity: 1,
  shape: "circle",
  rotationAlignment: "viewport",
  labelRotationAlignment: "viewport",
  visibility: "visible",
  depth: "nodes",
  zIndex: 0,
  label: "",
  labelColor: "#000",
  labelSize: 12,
  labelFont: "sans-serif",
  labelVisibility: "auto",
  labelPosition: "right",
  labelAngle: 0,
  labelDepth: "nodes",
  backdropVisibility: "hidden",
  backdropColor: "transparent",
  backdropShadowColor: "transparent",
  backdropShadowBlur: 0,
  backdropPadding: 0,
  backdropBorderColor: "transparent",
  backdropBorderWidth: 0,
  backdropCornerRadius: 0,
  backdropLabelPadding: -1,
  backdropArea: "both",
  labelAttachment: null,
  labelAttachmentPlacement: "below",
};

export const DEFAULT_EDGE_LABEL_SIZE = 12;

/**
 * Default field values for EdgeDisplayData, applied at the start of each style evaluation.
 */
export const DEFAULT_EDGE_DISPLAY_DATA: Omit<
  Required<EdgeDisplayData>,
  "parallelPath" | "labelPosition" | "labelBackgroundColor" | "labelBackgroundPadding" | "cursor" | "labelCursor"
> = {
  size: 1,
  color: "#ccc",
  opacity: 1,
  path: "straight",
  selfLoopPath: "loop",
  parallelSpread: 0.25,
  tail: "none",
  head: "none",
  visibility: "visible",
  depth: "edges",
  zIndex: 0,
  label: "",
  labelColor: "#666",
  labelSize: DEFAULT_EDGE_LABEL_SIZE,
  labelVisibility: "auto",
  labelDepth: "edges",
};

// Keys used as rule control flow — skipped when iterating over style properties.
const RULE_CONTROL_KEYS = new Set(["when", "whenState", "whenData", "then", "else"]);

// Initialize pre-computed key/value arrays for fast reset
const NODE_DEFAULT_KEYS = Object.keys(DEFAULT_NODE_DISPLAY_DATA);
const NODE_DEFAULT_VALUES = Object.values(DEFAULT_NODE_DISPLAY_DATA);
const EDGE_DEFAULT_KEYS = Object.keys(DEFAULT_EDGE_DISPLAY_DATA);
const EDGE_DEFAULT_VALUES = Object.values(DEFAULT_EDGE_DISPLAY_DATA);

type RuleApplier = (
  result: Record<string, unknown>,
  attributes: Attributes,
  state: object,
  graphState: object,
  graph: AbstractGraph,
) => void;

const NOT_CONSTANT = Symbol("not constant");

/**
 * Compiles a single style rule's properties.
 */
function compileStyleRule(rule: Record<string, unknown>, staticDefaults: Record<string, unknown>): RuleApplier {
  const keys: string[] = [];
  const resolvers: Resolver[] = [];
  // Literal primitives skip both the resolver call and the default lookup.
  const constants: unknown[] = [];
  for (const key in rule) {
    if (RULE_CONTROL_KEYS.has(key)) continue;
    const value = rule[key];
    keys.push(key);
    resolvers.push(compileValue(value));
    const isLiteral = value !== null && value !== undefined && typeof value !== "object" && typeof value !== "function";
    constants.push(isLiteral ? value : NOT_CONSTANT);
  }
  // Mirror depth onto labelDepth when a rule sets depth without labelDepth,
  // so label layers follow their element unless explicitly overridden.
  const mirrorDepth = "depth" in rule && !("labelDepth" in rule);
  const count = keys.length;

  return (result, attributes, state, graphState, graph) => {
    for (let i = 0; i < count; i++) {
      const key = keys[i];
      const constant = constants[i];
      result[key] =
        constant !== NOT_CONSTANT
          ? constant
          : resolvers[i](attributes, state, graphState, graph, result[key] ?? staticDefaults[key]);
    }
    if (mirrorDepth) result.labelDepth = result.depth;
  };
}

/**
 * Compiles the `cases` of a matchData / matchState rule, by case key.
 */
function compileCases(
  cases: Record<string, Record<string, unknown>>,
  staticDefaults: Record<string, unknown>,
): Map<string, RuleApplier> {
  const compiled = new Map<string, RuleApplier>();
  for (const key in cases) compiled.set(key, compileStyleRule(cases[key], staticDefaults));
  return compiled;
}

/**
 * Compiles a conditional rule: its `then` block when the predicate matches,
 * its optional `else` block otherwise.
 */
function compileConditionalRule(
  rule: Record<string, unknown>,
  staticDefaults: Record<string, unknown>,
  when: (a: Attributes, s: object, gs: object, g: AbstractGraph) => boolean,
): RuleApplier {
  const then = compileStyleRule(rule.then as Record<string, unknown>, staticDefaults);
  const otherwise = rule.else ? compileStyleRule(rule.else as Record<string, unknown>, staticDefaults) : null;
  return (result, a, s, gs, g) => {
    if (when(a, s, gs, g)) then(result, a, s, gs, g);
    else otherwise?.(result, a, s, gs, g);
  };
}

/**
 * Compiles a rule of any kind (match, conditional or plain).
 */
function compileRule(rule: Record<string, unknown>, staticDefaults: Record<string, unknown>): RuleApplier {
  if ("matchData" in rule && "cases" in rule) {
    const attribute = rule.matchData as string;
    const cases = compileCases(rule.cases as Record<string, Record<string, unknown>>, staticDefaults);
    return (result, a, s, gs, g) => cases.get(String(a[attribute] ?? ""))?.(result, a, s, gs, g);
  }
  if ("matchState" in rule && "cases" in rule) {
    const flag = rule.matchState as string;
    const cases = compileCases(rule.cases as Record<string, Record<string, unknown>>, staticDefaults);
    return (result, a, s, gs, g) =>
      cases.get(String((s as Record<string, unknown>)[flag] ?? ""))?.(result, a, s, gs, g);
  }
  if ("when" in rule && "then" in rule) {
    const when = rule.when as (a: Attributes, s: object, gs: object, g: AbstractGraph) => boolean;
    return compileConditionalRule(rule, staticDefaults, when);
  }
  if ("whenState" in rule && "then" in rule) {
    const when = compileStatePredicate(rule.whenState);
    return compileConditionalRule(rule, staticDefaults, (_a, s) => when(s));
  }
  if ("whenData" in rule && "then" in rule) {
    const when = compileDataPredicate(rule.whenData);
    return compileConditionalRule(rule, staticDefaults, (a) => when(a));
  }
  return compileStyleRule(rule, staticDefaults);
}

/**
 * Compiles a style declaration (object or array of rules) into one function
 * that applies all its rules in order.
 */
function compileRules(
  styleDeclaration: Record<string, unknown> | Record<string, unknown>[],
  staticDefaults: Record<string, unknown>,
): RuleApplier {
  const rules = (Array.isArray(styleDeclaration) ? styleDeclaration : [styleDeclaration]).map((rule) =>
    compileRule(rule, staticDefaults),
  );
  const count = rules.length;
  return (result, attributes, state, graphState, graph) => {
    for (let i = 0; i < count; i++) rules[i](result, attributes, state, graphState, graph);
  };
}

/** A compiled style declaration; see {@link compileNodeStyle} and {@link compileEdgeStyle}. */
export type CompiledStyle<D> = (
  attributes: Attributes,
  state: object,
  graphState: object,
  graph: AbstractGraph,
  target?: D,
) => D;

/**
 * Compiles a node style declaration. The returned function writes results
 * directly into the target NodeDisplayData (or a fresh object if not provided).
 * It does not set `highlighted`: that must be assigned by the caller from node state.
 */
export function compileNodeStyle(
  styleDeclaration: Record<string, unknown> | Record<string, unknown>[] | undefined,
): CompiledStyle<NodeDisplayData> {
  const applyRules = styleDeclaration ? compileRules(styleDeclaration, DEFAULT_NODE_DISPLAY_DATA) : null;

  return (attributes, state, graphState, graph, target) => {
    let r: Record<string, unknown>;
    if (target) {
      r = target as unknown as Record<string, unknown>;
      for (let i = 0, l = NODE_DEFAULT_KEYS.length; i < l; i++) {
        r[NODE_DEFAULT_KEYS[i]] = NODE_DEFAULT_VALUES[i];
      }
    } else {
      r = { ...DEFAULT_NODE_DISPLAY_DATA };
    }
    // x/y and optional label-background fields have no fixed default
    // reset them so stale values from a previous render cycle don't survive into
    // this evaluation:
    r.x = undefined;
    r.y = undefined;
    r.labelBackgroundColor = undefined;
    r.labelBackgroundPadding = undefined;
    r.labelCursor = undefined;

    if (!applyRules) {
      // No styles, resolve from attributes with defaults
      r.x = (attributes.x as number) ?? 0;
      r.y = (attributes.y as number) ?? 0;
      r.size = (attributes.size as number) ?? 10;
      r.color = (attributes.color as string) ?? "#666";
      r.label = (attributes.label as string) ?? "";
      return r as unknown as NodeDisplayData;
    }

    applyRules(r, attributes, state, graphState, graph);
    return r as unknown as NodeDisplayData;
  };
}

/**
 * Compiles an edge style declaration. The returned function writes results
 * directly into the target EdgeDisplayData (or a fresh object if not provided).
 */
export function compileEdgeStyle(
  styleDeclaration: Record<string, unknown> | Record<string, unknown>[] | undefined,
): CompiledStyle<EdgeDisplayData> {
  const applyRules = styleDeclaration ? compileRules(styleDeclaration, DEFAULT_EDGE_DISPLAY_DATA) : null;

  return (attributes, state, graphState, graph, target) => {
    let r: Record<string, unknown>;
    if (target) {
      r = target as unknown as Record<string, unknown>;
      for (let i = 0, l = EDGE_DEFAULT_KEYS.length; i < l; i++) {
        r[EDGE_DEFAULT_KEYS[i]] = EDGE_DEFAULT_VALUES[i];
      }
    } else {
      r = { ...DEFAULT_EDGE_DISPLAY_DATA };
    }

    if (!applyRules) {
      r.size = (attributes.size as number) ?? 1;
      r.color = (attributes.color as string) ?? "#ccc";
      r.label = (attributes.label as string) ?? "";
      return r as unknown as EdgeDisplayData;
    }

    applyRules(r, attributes, state, graphState, graph);

    // Normalize: numeric labelPosition is not rendered (treat as default/undefined)
    if (typeof r.labelPosition === "number") r.labelPosition = undefined;

    return r as unknown as EdgeDisplayData;
  };
}

/**
 * Evaluates a complete node style declaration for a specific node.
 * Writes results directly into the target NodeDisplayData (or a fresh object if not provided).
 * Does not set `highlighted` — that must be assigned by the caller from node state.
 *
 * @param styleDeclaration - The style declaration (object or array of rules)
 * @param attributes - The node's attributes
 * @param state - The node's state
 * @param graphState - The graph-level state
 * @param graph - The graph instance
 * @param target - Optional existing NodeDisplayData to write into (avoids allocation)
 * @returns The populated NodeDisplayData
 */
export function evaluateNodeStyle<
  NA extends Attributes = Attributes,
  NS extends BaseNodeState = BaseNodeState,
  GS extends BaseGraphState = BaseGraphState,
>(
  styleDeclaration: Record<string, unknown> | Record<string, unknown>[] | undefined,
  attributes: NA,
  state: NS,
  graphState: GS,
  graph: AbstractGraph,
  target?: NodeDisplayData,
): NodeDisplayData {
  return compileNodeStyle(styleDeclaration)(attributes, state, graphState, graph, target);
}

/**
 * Evaluates a complete edge style declaration for a specific edge.
 * Writes results directly into the target EdgeDisplayData (or a fresh object if not provided).
 *
 * @param styleDeclaration - The style declaration (object or array of rules)
 * @param attributes - The edge's attributes
 * @param state - The edge's state
 * @param graphState - The graph-level state
 * @param graph - The graph instance
 * @param target - Optional existing EdgeDisplayData to write into (avoids allocation)
 * @returns The populated EdgeDisplayData
 */
export function evaluateEdgeStyle<
  EA extends Attributes = Attributes,
  ES extends BaseEdgeState = BaseEdgeState,
  GS extends BaseGraphState = BaseGraphState,
>(
  styleDeclaration: Record<string, unknown> | Record<string, unknown>[] | undefined,
  attributes: EA,
  state: ES,
  graphState: GS,
  graph: AbstractGraph,
  target?: EdgeDisplayData,
): EdgeDisplayData {
  return compileEdgeStyle(styleDeclaration)(attributes, state, graphState, graph, target);
}

/**
 * Resolved stage style values.
 */
export interface ResolvedStageStyle {
  cursor?: string;
  background?: string;
}

/**
 * Resolves a single StageStyleValue to a concrete value.
 */
function resolveStageStyleValue<GS extends BaseGraphState, T>(
  value: StageStyleValue<GS, T> | undefined,
  graphState: GS,
  defaultValue?: T,
): T | undefined {
  if (value === undefined || value === null) return defaultValue;
  if (typeof value === "function") return (value as (gs: GS) => T)(graphState) ?? defaultValue;
  if (typeof value === "object" && "when" in value) {
    const cond = value as StageInlineFunctionConditional<GS, T>;
    const matches = cond.when(graphState);
    const branch = matches ? cond.then : cond.else;
    if (branch === undefined) return defaultValue;
    if (typeof branch === "function") return (branch as (gs: GS) => T)(graphState) ?? defaultValue;
    return branch ?? defaultValue;
  }
  if (typeof value === "object" && "whenState" in value) {
    const cond = value as StageInlineConditional<GS, T>;
    const matches = evaluateStatePredicate(cond.whenState as StatePredicate<GS>, graphState);
    const branch = matches ? cond.then : cond.else;
    if (branch === undefined) return defaultValue;
    if (typeof branch === "function") return (branch as (gs: GS) => T)(graphState) ?? defaultValue;
    return branch ?? defaultValue;
  }
  return (value as T) ?? defaultValue;
}

/**
 * Evaluates a complete stage style declaration.
 */
export function evaluateStageStyle<GS extends BaseGraphState>(
  styleDeclaration: Record<string, unknown> | Record<string, unknown>[] | undefined,
  graphState: GS,
): ResolvedStageStyle {
  const result: ResolvedStageStyle = {};
  if (!styleDeclaration) return result;

  const rules = Array.isArray(styleDeclaration) ? styleDeclaration : [styleDeclaration];

  for (const rule of rules) {
    if ("when" in rule && "then" in rule) {
      const matches = (rule.when as (gs: GS) => boolean)(graphState);
      const branch = matches ? rule.then : rule.else;
      if (branch && typeof branch === "object") {
        applyStageStyleRule(result, branch as Record<string, unknown>, graphState);
      }
    } else if ("whenState" in rule && "then" in rule) {
      const matches = evaluateStatePredicate(rule.whenState as StatePredicate<GS>, graphState);
      const branch = matches ? rule.then : rule.else;
      if (branch && typeof branch === "object") {
        applyStageStyleRule(result, branch as Record<string, unknown>, graphState);
      }
    } else {
      applyStageStyleRule(result, rule, graphState);
    }
  }

  return result;
}

function applyStageStyleRule<GS extends BaseGraphState>(
  result: ResolvedStageStyle,
  rule: Record<string, unknown>,
  graphState: GS,
): void {
  for (const [key, value] of Object.entries(rule)) {
    if (RULE_CONTROL_KEYS.has(key)) continue;
    (result as Record<string, unknown>)[key] = resolveStageStyleValue(
      value as StageStyleValue<GS, unknown>,
      graphState,
    );
  }
}

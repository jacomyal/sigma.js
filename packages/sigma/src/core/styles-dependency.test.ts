/**
 * Unit tests for analyzeStyleDeclaration.
 */
import { analyzeStyleDeclaration } from "sigma/types";
import { describe, expect, test } from "vitest";

describe("analyzeStyleDeclaration", () => {
  describe("dependency analysis", () => {
    describe("static styles", () => {
      test("returns 'static' for undefined", () => {
        expect(analyzeStyleDeclaration(undefined).dependency).toBe("static");
      });

      test("returns 'static' for literal values only", () => {
        expect(analyzeStyleDeclaration({ color: "#f00", size: 10 }).dependency).toBe("static");
      });

      test("returns 'static' for attribute bindings", () => {
        expect(analyzeStyleDeclaration({ color: { attribute: "color" } }).dependency).toBe("static");
      });

      test("returns 'static' for numerical attribute bindings", () => {
        expect(
          analyzeStyleDeclaration({
            size: { attribute: "score", min: 2, max: 20, minValue: 0, maxValue: 100 },
          }).dependency,
        ).toBe("static");
      });

      test("returns 'static' for categorical attribute bindings", () => {
        expect(
          analyzeStyleDeclaration({
            color: { attribute: "category", dict: { A: "#f00", B: "#0f0" } },
          }).dependency,
        ).toBe("static");
      });

      test("returns 'static' for array of static rules", () => {
        expect(analyzeStyleDeclaration([{ color: "#f00" }, { size: { attribute: "size" } }]).dependency).toBe("static");
      });
    });

    describe("item-state styles", () => {
      test("returns 'item-state' for string predicate in rule", () => {
        expect(analyzeStyleDeclaration([{ whenState: "isHovered", then: { color: "#f00" } }]).dependency).toBe(
          "item-state",
        );
      });

      test("returns 'item-state' for array predicate in rule", () => {
        expect(
          analyzeStyleDeclaration([{ whenState: ["isHovered", "isHighlighted"], then: { color: "#f00" } }]).dependency,
        ).toBe("item-state");
      });

      test("returns 'item-state' for object predicate in rule", () => {
        expect(analyzeStyleDeclaration([{ whenState: { isHovered: true }, then: { color: "#f00" } }]).dependency).toBe(
          "item-state",
        );
      });

      test("returns 'item-state' for inline conditional with string predicate", () => {
        expect(
          analyzeStyleDeclaration({
            color: { whenState: "isHovered", then: "#f00", else: "#ccc" },
          }).dependency,
        ).toBe("item-state");
      });

      test("returns 'item-state' for inline conditional with object predicate", () => {
        expect(
          analyzeStyleDeclaration({
            color: { whenState: { isHovered: true }, then: "#f00", else: "#ccc" },
          }).dependency,
        ).toBe("item-state");
      });

      test("returns 'item-state' when mixed with static rules", () => {
        expect(
          analyzeStyleDeclaration([
            { size: 10, color: { attribute: "color" } },
            { whenState: "isHovered", then: { size: 20 } },
          ]).dependency,
        ).toBe("item-state");
      });
    });

    describe("graph-state styles", () => {
      test("returns 'graph-state' for function predicate in rule", () => {
        expect(analyzeStyleDeclaration([{ when: () => true, then: { color: "#f00" } }]).dependency).toBe("graph-state");
      });

      test("returns 'graph-state' for value function in rule", () => {
        expect(analyzeStyleDeclaration({ color: () => "#f00" }).dependency).toBe("graph-state");
      });

      test("returns 'graph-state' for inline conditional with function predicate", () => {
        expect(
          analyzeStyleDeclaration({
            color: { when: () => true, then: "#f00", else: "#ccc" },
          }).dependency,
        ).toBe("graph-state");
      });

      test("returns 'graph-state' for value function inside inline conditional then", () => {
        expect(
          analyzeStyleDeclaration({
            color: { whenState: "isHovered", then: () => "#f00", else: "#ccc" },
          }).dependency,
        ).toBe("graph-state");
      });

      test("returns 'graph-state' for value function inside inline conditional else", () => {
        expect(
          analyzeStyleDeclaration({
            color: { whenState: "isHovered", then: "#f00", else: () => "#ccc" },
          }).dependency,
        ).toBe("graph-state");
      });

      test("returns 'graph-state' for value function inside conditional rule then branch", () => {
        expect(analyzeStyleDeclaration([{ whenState: "isHovered", then: { color: () => "#f00" } }]).dependency).toBe(
          "graph-state",
        );
      });

      test("returns 'graph-state' even when mixed with item-state rules", () => {
        expect(
          analyzeStyleDeclaration([{ whenState: "isHovered", then: { size: 20 } }, { color: () => "#f00" }]).dependency,
        ).toBe("graph-state");
      });
    });

    describe("match/cases styles", () => {
      test("returns 'static' for match/cases with literal values", () => {
        expect(
          analyzeStyleDeclaration([{ matchData: "type", cases: { A: { color: "#f00" }, B: { color: "#0f0" } } }])
            .dependency,
        ).toBe("static");
      });

      test("returns 'static' for match/cases with attribute bindings", () => {
        expect(
          analyzeStyleDeclaration([
            { matchData: "type", cases: { A: { size: { attribute: "score", min: 5, max: 50 } } } },
          ]).dependency,
        ).toBe("static");
      });

      test("returns 'graph-state' for match/cases with function values", () => {
        expect(analyzeStyleDeclaration([{ matchData: "type", cases: { A: { color: () => "#f00" } } }]).dependency).toBe(
          "graph-state",
        );
      });

      test("returns 'static' when mixed with other static rules", () => {
        expect(
          analyzeStyleDeclaration([{ color: "#666" }, { matchData: "type", cases: { A: { color: "#f00" } } }])
            .dependency,
        ).toBe("static");
      });

      test("returns 'item-state' when mixed with item-state rules", () => {
        expect(
          analyzeStyleDeclaration([
            { matchData: "type", cases: { A: { color: "#f00" } } },
            { whenState: "isHovered", then: { size: 20 } },
          ]).dependency,
        ).toBe("item-state");
      });
    });
  });

  describe("positionsFromAttributes", () => {
    const fromAttributes = (styles: Parameters<typeof analyzeStyleDeclaration>[0]) =>
      analyzeStyleDeclaration(styles).positionsFromAttributes;

    test("is true for direct bindings on x and y", () => {
      expect(fromAttributes([{ x: { attribute: "x" }, y: { attribute: "y" } }, { color: "#f00" }])).toBe(true);
    });

    test("is false without styles or without bindings on both x and y", () => {
      expect(fromAttributes(undefined)).toBe(false);
      expect(fromAttributes({ x: { attribute: "x" } })).toBe(false);
    });

    test("is false when x or y is mapped, computed or conditional", () => {
      expect(fromAttributes({ x: { attribute: "x", min: 0, max: 1 }, y: { attribute: "y" } })).toBe(false);
      expect(fromAttributes({ x: () => 0, y: { attribute: "y" } })).toBe(false);
      expect(
        fromAttributes([
          { x: { attribute: "x" }, y: { attribute: "y" } },
          { whenState: "isDragged", then: { x: { attribute: "dragX" } } },
        ]),
      ).toBe(false);
      expect(
        fromAttributes([
          { x: { attribute: "x" }, y: { attribute: "y" } },
          { matchData: "type", cases: { a: { y: { attribute: "otherY" } } } },
        ]),
      ).toBe(false);
    });

    test("is false when two rules bind x to different attributes", () => {
      expect(fromAttributes([{ x: { attribute: "x" }, y: { attribute: "y" } }, { x: { attribute: "lng" } }])).toBe(
        false,
      );
    });
  });

  describe("position attribute extraction", () => {
    test("returns null for undefined declaration", () => {
      const { xAttribute, yAttribute } = analyzeStyleDeclaration(undefined);
      expect(xAttribute).toBeNull();
      expect(yAttribute).toBeNull();
    });

    test("returns null when x/y are not set", () => {
      const { xAttribute, yAttribute } = analyzeStyleDeclaration({ color: "#f00" });
      expect(xAttribute).toBeNull();
      expect(yAttribute).toBeNull();
    });

    test("extracts attribute names from direct bindings", () => {
      const { xAttribute, yAttribute } = analyzeStyleDeclaration({
        x: { attribute: "lng" },
        y: { attribute: "lat" },
      });
      expect(xAttribute).toBe("lng");
      expect(yAttribute).toBe("lat");
    });

    test("extracts from array of rules", () => {
      const { xAttribute, yAttribute } = analyzeStyleDeclaration([
        { x: { attribute: "lng" } },
        { y: { attribute: "lat" } },
      ]);
      expect(xAttribute).toBe("lng");
      expect(yAttribute).toBe("lat");
    });

    test("uses first binding found", () => {
      const { xAttribute } = analyzeStyleDeclaration([{ x: { attribute: "lng" } }, { x: { attribute: "longitude" } }]);
      expect(xAttribute).toBe("lng");
    });

    test("returns null for function values", () => {
      const { xAttribute } = analyzeStyleDeclaration({ x: () => 0 });
      expect(xAttribute).toBeNull();
    });

    test("ignores x/y inside conditional rules", () => {
      const { xAttribute } = analyzeStyleDeclaration([{ whenState: "isDragged", then: { x: { attribute: "lng" } } }]);
      expect(xAttribute).toBeNull();
    });
  });
});

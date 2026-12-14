import { existsSync, readFileSync, readdirSync } from "node:fs";
import process from "node:process";
import semver from "semver";

// Fails when a peer range accepts versions that a workspace dependency refuses

type Manifest = {
  name: string;
  dependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
};

const packagesDir = new URL("../packages/", import.meta.url);
const manifests = new Map<string, Manifest>();
for (const dir of readdirSync(packagesDir)) {
  const path = new URL(`${dir}/package.json`, packagesDir);
  if (!existsSync(path)) continue;
  const manifest: Manifest = JSON.parse(readFileSync(path, "utf8"));
  manifests.set(manifest.name, manifest);
}

const errors: string[] = [];
for (const pkg of manifests.values()) {
  for (const depName of Object.keys(pkg.dependencies || {})) {
    const dep = manifests.get(depName);
    if (!dep) continue;
    for (const [peer, depRange] of Object.entries(dep.peerDependencies || {})) {
      const range = pkg.peerDependencies?.[peer];
      if (!range) continue;
      const min = semver.minVersion(range);
      if (!min || !semver.satisfies(min, depRange))
        errors.push(`${pkg.name} has peer ${peer}@${range}, but ${depName} requires ${peer}@${depRange}`);
    }
  }
}

if (errors.length) {
  // eslint-disable-next-line no-console
  console.error(errors.join("\n"));
  process.exit(1);
}

import { readFileSync } from "node:fs";

const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const deps = { ...pkg.dependencies, ...pkg.devDependencies };
const remixDeps = Object.entries(deps).filter(([name]) =>
	name.startsWith("@remix-run/"),
);

if (new Set(remixDeps.map(([, version]) => version)).size > 1) {
	for (const [name, version] of remixDeps) console.error(`${name} ${version}`);
	console.error("@remix-run/* must use the same version");
	process.exit(1);
}

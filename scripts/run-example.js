import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { PNG } from "pngjs";
import Module from "manifold-3d";
import * as THREE from "three";
import { STLExporter } from "three/addons/exporters/STLExporter.js";
import { extractContour } from "../src/contour.js";
import { createCutters, defaults } from "../src/geometry.js";

// The PNG and SVG star use the same polygon from create-examples.js.
const image = PNG.sync.read(readFileSync(new URL("../examples/stern.png", import.meta.url)));
const parameters = { ...defaults, size: 15, base: 8, margin: 8 - defaults.wall };
const api = await Module();
api.setup();
const { shapes, warnings } = extractContour(image);
const result = createCutters(api, shapes, parameters);
const body = new api.Manifold(new api.Mesh({ numProp: 3,
  vertProperties: result.positions, triVerts: result.indices }));
const pieces = body.decompose();
assert.equal(body.status(), "NoError");
assert.equal(pieces.length, 1);
assert.ok(Math.abs(result.bounds.max[2] - 23) < 0.001);
pieces.forEach((piece) => piece.delete());
body.delete();
const geometry = new THREE.BufferGeometry();
geometry.setAttribute("position", new THREE.BufferAttribute(result.positions, 3));
geometry.setIndex(new THREE.BufferAttribute(result.indices, 1));
const stl = new STLExporter().parse(new THREE.Mesh(geometry), { binary: true });
writeFileSync(new URL("../examples/stern.stl", import.meta.url),
  Buffer.from(stl.buffer, stl.byteOffset, stl.byteLength));
const report = { source: "stern.png (gleiche Silhouette wie stern.svg)", parameters,
  warnings, bounds: result.bounds, triangles: result.triangles,
  volumeMm3: result.volume, connectedPieces: pieces.length, manifoldStatus: "NoError" };
writeFileSync(new URL("../examples/stern-run.json", import.meta.url), JSON.stringify(report, null, 2) + "\n");
geometry.dispose();
console.log(JSON.stringify(report, null, 2));

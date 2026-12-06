import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
import { Resvg } from "@resvg/resvg-js";
import { PNG } from "pngjs";
import Module from "manifold-3d";
import * as THREE from "three";
import { STLExporter } from "three/addons/exporters/STLExporter.js";
import { extractContour } from "../src/contour.js";
import { createCutters, defaults } from "../src/geometry.js";

const directory = new URL("../examples/", import.meta.url);
const api = await Module();
api.setup();
const requested = process.argv.slice(2);
const reports = requested.length
  ? JSON.parse(readFileSync(new URL("stl-export.json", directory), "utf8")).filter((report) => !requested.includes(report.input.replace(/\.svg$/, "")))
  : [];
for (const name of ["stern", "raute", "herz", "kreis", "oval", "kapsel", "blitz", "quadrat", "dreieck", "rechteck", "penis", "boobies"]) {
  if (requested.length && !requested.includes(name)) continue;
  const svg = readFileSync(new URL(`${name}.svg`, directory), "utf8");
  // Transparent padding prevents contours from touching the raster boundary.
  const viewBox = svg.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
  const [x, y, width, height] = viewBox;
  const padding = Math.max(width, height) * 0.02;
  const padded = svg.replace(/viewBox="[^"]+"/, `viewBox="${x - padding} ${y - padding} ${width + padding * 2} ${height + padding * 2}"`)
    .replace(/width="[^"]+"/, `width="${width + padding * 2}"`)
    .replace(/height="[^"]+"/, `height="${height + padding * 2}"`);
  const png = new Resvg(padded, { fitTo: { mode: "width", value: 1024 } }).render().asPng();
  const { shapes, warnings } = extractContour(PNG.sync.read(png));
  const points = shapes.flatMap((shape) => shape.points);
  const xs = points.map(([x]) => x), ys = points.map(([, y]) => y);
  const contourWidth = Math.max(...xs) - Math.min(...xs);
  const contourHeight = Math.max(...ys) - Math.min(...ys);
  const wall = name === "boobies" ? 0.6 : defaults.wall;
  const parameters = { ...defaults, wall, size: 15 * contourWidth / Math.max(contourWidth, contourHeight), base: 8, margin: 8 - wall };
  if (name === "boobies") parameters.supportWidth = 0.8;
  const result = createCutters(api, shapes, parameters);
  if (name === "boobies") {
    assert.equal(shapes.length, 1);
    assert.equal(shapes[0].holes.length, 2);
    for (const insert of [1, 2]) assert.equal(result.supports.filter(({ from, to }) => from === insert || to === insert).length, 3);
  }
  const body = new api.Manifold(new api.Mesh({ numProp: 3, vertProperties: result.positions, triVerts: result.indices }));
  const pieces = body.decompose();
  assert.equal(body.status(), "NoError", name);
  assert.equal(pieces.length, 1, name);
  const cx = result.contour.map(([x]) => x), cy = result.contour.map(([, y]) => y);
  const longestSide = Math.max(Math.max(...cx) - Math.min(...cx), Math.max(...cy) - Math.min(...cy));
  assert.ok(Math.abs(longestSide - 15) < 0.001, name);
  pieces.forEach((piece) => piece.delete());
  body.delete();
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(result.positions, 3));
  geometry.setIndex(new THREE.BufferAttribute(result.indices, 1));
  const stl = new STLExporter().parse(new THREE.Mesh(geometry), { binary: true });
  writeFileSync(new URL(`${name}.stl`, directory), Buffer.from(stl.buffer, stl.byteOffset, stl.byteLength));
  geometry.dispose();
  reports.push({ input: `${name}.svg`, output: `${name}.stl`, parameters, longestContourSideMm: longestSide,
    supports: result.supports, bounds: result.bounds, triangles: result.triangles, volumeMm3: result.volume, manifoldStatus: "NoError", connectedPieces: 1, warnings });
  console.log(`${name}: ${result.triangles} triangles, closed and connected, contour ${longestSide.toFixed(3)} mm`);
}
writeFileSync(new URL("stl-export.json", directory), JSON.stringify(reports, null, 2) + "\n");

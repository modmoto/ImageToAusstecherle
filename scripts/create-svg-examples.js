import { readFileSync, writeFileSync } from "node:fs";

const directory = new URL("../examples/", import.meta.url);
const shapes = {
  raute: '<polygon points="256,46 406,256 256,466 106,256"/>',
  kreis: '<circle cx="256" cy="256" r="200"/>',
  oval: '<ellipse cx="256" cy="256" rx="150" ry="205"/>',
  kapsel: '<path d="M 116,196 A 140,140 0 0 1 396,196 L 396,316 A 140,140 0 0 1 116,316 Z"/>',
  blitz: '<path d="M 290,48 L 112,280 L 242,260 L 194,464 L 404,196 L 270,218 Z"/>',
  dreieck: '<polygon points="256,56 456,432 56,432"/>',
  rechteck: '<rect x="56" y="126" width="400" height="260"/>',
};
const bounds = {
  raute: [106, 46, 406, 466],
  kreis: [56, 56, 456, 456], oval: [106, 51, 406, 461],
  kapsel: [116, 56, 396, 456], blitz: [112, 48, 404, 464],
  dreieck: [56, 56, 456, 432], rechteck: [56, 126, 456, 386],
};
for (const name of ["stern", "herz", "quadrat"]) {
  const source = readFileSync(new URL(`${name}.svg`, directory), "utf8");
  const polygon = source.match(/<polygon[^>]*points="([^"]+)"[^>]*\/>/);
  shapes[name] = polygon[0];
  const vertices = polygon[1].trim().split(/\s+/).map((pair) => pair.split(",").map(Number));
  bounds[name] = [Math.min(...vertices.map(([x]) => x)), Math.min(...vertices.map(([, y]) => y)), Math.max(...vertices.map(([x]) => x)), Math.max(...vertices.map(([, y]) => y))];
}
for (const [name, shape] of Object.entries(shapes)) {
  const [x, y, right, bottom] = bounds[name];
  const width = right - x, height = bottom - y;
  const scale = 15 / Math.max(width, height);
  writeFileSync(new URL(`${name}.svg`, directory),
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width * scale}mm" height="${height * scale}mm" viewBox="${x} ${y} ${width} ${height}"><title>${name}</title><g fill="black">${shape}</g></svg>\n`);
}
console.log("SVG-Satz ergänzt: Stern, Raute, Herz, Kreis, Oval, Kapsel, Blitz, Quadrat, Dreieck und Rechteck.");

import { readFileSync, writeFileSync } from "node:fs";

const directory = new URL("../examples/", import.meta.url);
const shapes = {
  penis: '<path d="M 196,326 L 196,190 Q 176,190 176,170 L 176,126 C 176,84 207,50 244,47 L 251,62 Q 256,69 261,62 L 268,47 C 305,50 336,84 336,126 L 336,170 Q 336,190 316,190 L 316,326 C 362,298 416,326 416,380 C 416,424 380,460 336,460 C 302,460 274,444 256,420 C 238,444 210,460 176,460 C 132,460 96,424 96,380 C 96,326 150,298 196,326 Z"/>',
  boobies: '<path d="M 18,178 C 18,112 52,62 116,62 C 164,62 194,94 226,94 C 258,94 286,62 334,62 C 398,62 432,112 432,178 C 432,232 389,276 334,276 C 279,276 234,234 234,184 Q 226,176 218,184 C 218,234 171,276 116,276 C 62,276 18,232 18,178 Z M 139,224 A 23,23 0 1 0 93,224 A 23,23 0 1 0 139,224 Z M 357,224 A 23,23 0 1 0 311,224 A 23,23 0 1 0 357,224 Z" fill-rule="evenodd"/>',
  raute: '<polygon points="256,46 406,256 256,466 106,256"/>',
  kreis: '<circle cx="256" cy="256" r="200"/>',
  oval: '<ellipse cx="256" cy="256" rx="150" ry="205"/>',
  kapsel: '<path d="M 116,196 A 140,140 0 0 1 396,196 L 396,316 A 140,140 0 0 1 116,316 Z"/>',
  blitz: '<path d="M 290,48 L 112,280 L 242,260 L 194,464 L 404,196 L 270,218 Z"/>',
  dreieck: '<polygon points="256,56 456,432 56,432"/>',
  rechteck: '<rect x="56" y="126" width="400" height="260"/>',
};
const bounds = {
  penis: [96, 47, 416, 460],
  boobies: [18, 62, 432, 276],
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
console.log("SVG-Satz ergänzt: Stern, Raute, Herz, Kreis, Oval, Kapsel, Blitz, Quadrat, Dreieck, Rechteck, Penis und Boobies.");

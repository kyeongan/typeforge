import type { Challenge } from "./types";

const challenge: Challenge = {
  id: "shape-area",
  title: "Discriminated Union",
  difficulty: "intermediate",
  topics: ["narrowing", "unions"],
  kind: "implement",
  estMinutes: 8,
  prompt: `\`Shape\` is a discriminated union tagged by \`kind\`. Implement \`area\` so it returns the correct area for each shape.

- circle: π × radius²
- rectangle: width × height
- triangle: ½ × base × height

Let TypeScript narrow the type as you switch on \`kind\`.`,
  starterCode: `type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rectangle"; width: number; height: number }
  | { kind: "triangle"; base: number; height: number };

function area(shape: Shape): number {
  // TODO: switch on shape.kind and compute the area
  return 0;
}`,
  tests: `test("circle area", () => {
  expect(area({ kind: "circle", radius: 2 })).toBeCloseTo(Math.PI * 4);
});
test("rectangle area", () => {
  expect(area({ kind: "rectangle", width: 3, height: 4 })).toBe(12);
});
test("triangle area", () => {
  expect(area({ kind: "triangle", base: 6, height: 8 })).toBe(24);
});`,
  solution: `type Shape =
  | { kind: "circle"; radius: number }
  | { kind: "rectangle"; width: number; height: number }
  | { kind: "triangle"; base: number; height: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Math.PI * shape.radius ** 2;
    case "rectangle":
      return shape.width * shape.height;
    case "triangle":
      return 0.5 * shape.base * shape.height;
  }
}`,
  hints: [
    "A switch on shape.kind lets TypeScript narrow to the matching variant in each case.",
    "Inside case \"circle\", shape.radius is available; inside \"rectangle\", width and height are.",
  ],
};

export default challenge;

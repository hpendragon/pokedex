import { cleanInput } from "./repl";
import { describe, expect, test } from "vitest";

describe.each([
  {
    input: "  hello  world  ",
    expected: ["hello", "world"],
  },
  {
    input: "Charmander Bulbasaur PIKACHU",
    expected: ["charmander", "bulbasaur", "pikachu"],
  },
  {
    input: "   multiple   spaces   between   words   ",
    expected: ["multiple", "spaces", "between", "words"],
  },
  {
    input: "UPPERCASE lowercase MiXeD",
    expected: ["uppercase", "lowercase", "mixed"],
  },
  {
    input: "single",
    expected: ["single"],
  },
  {
    input: "   ",
    expected: [],
  },
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    const actual = cleanInput(input);

    expect(actual).toHaveLength(expected.length);
    for (const i in expected) {
      expect(actual.at(Number(i))).toBe(expected.at(Number(i)));
    }
  });
});

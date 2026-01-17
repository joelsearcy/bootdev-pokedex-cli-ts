import { cleanInput } from "./repl";
import { describe, expect, test } from "vitest";

describe.each([
  {
    input: "  hello  world  ",
    expected: ["hello", "world"],
  },
  {
    input: "foo\tbar\tbaz",
    expected: ["foo", "bar", "baz"],
  },
  {
    input: "   singleword   ",
    expected: ["singleword"],
  },
  {
    input: "",
    expected: [],
  },
  {
    input: "    ",
    expected: [],
  },
  {
    input: "multiple   spaces   between   words",
    expected: ["multiple", "spaces", "between", "words"],
  },
  {
    input: "Charmander Bulbasaur PIKACHU",
    expected: ["charmander", "bulbasaur", "pikachu"],
  }
  // TODO: more test cases here
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    const actual = cleanInput(input);

    // The `expect` and `toHaveLength` functions are from vitest
    // they will fail the test if the condition is not met
    expect(actual).toHaveLength(expected.length);
    for (const i in expected) {
      // likewise, the `toBe` function will fail the test if the values are not equal
      expect(actual[i]).toBe(expected[i]);
    }
  });
});
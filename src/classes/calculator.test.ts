import { describe, test, expect } from "@jest/globals";

import { Calculator } from "./calculator.ts";

describe("Validamos el grupos operaciones de la caluculadora", () => {
  const calculator = new Calculator();
  test("Suma", () => {
    const { result } = calculator.calculate({
      inputOne: 10,
      inputTwo: 5,
      operator: "+" as const,
    });
    expect(result).toBe(15);
  });

  test("Rest", () => {
    const { result } = calculator.calculate({
      inputOne: 10,
      inputTwo: 5,
      operator: "-" as const,
    });
    expect(result).toBe(5);
  });
});

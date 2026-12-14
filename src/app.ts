import { Calculator } from "./classes/calculator.ts";
import type { CalculationRequest } from "./interfaces/calculation.interface.ts";

const firstNumber = 10;
const secondNumber = 30;
const request: CalculationRequest = {
  inputOne: firstNumber,
  inputTwo: secondNumber,
  operator: "+",
};
const calculator = new Calculator();
const result = calculator.calculate(request);

console.log("Result:", result);

import type { Operator } from "../types/operator.type.ts";

export interface CalculationRequest {
  inputOne: number;
  inputTwo: number;
  operator: Operator;
}

export interface CalculationResponse extends CalculationRequest {
  result: number;
}

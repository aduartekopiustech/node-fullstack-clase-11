import type {
  CalculationRequest,
  CalculationResponse,
} from "./calculation.interface.ts";

export interface CalculatorContract {
  calculate(request: CalculationRequest): CalculationResponse;
}

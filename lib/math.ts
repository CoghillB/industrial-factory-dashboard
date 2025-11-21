// lib/math.ts
import Decimal from "decimal.js";

// Configure Decimal.js to use a precision of 20 decimal places for engineering calculations
Decimal.set({ precision: 20, rounding: Decimal.ROUND_HALF_UP });

// Abstract the type so the rest of the app doesn't know weuse decimal.js
export type PrecisionNumber = Decimal;

// Helper to convert standard numbers/strings to PrecisionNumber
export const toPrecision = (val: number | string): PrecisionNumber => new Decimal(val);
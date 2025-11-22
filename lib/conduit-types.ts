import Decimal from "decimal.js";

// 1. Set up Precision Math
Decimal.set({ precision: 20, rounding: Decimal.ROUND_HALF_UP });
export type PrecisionNumber = Decimal;
export const toPrecision = (val: number | string): PrecisionNumber => new Decimal(val);

// 2. Generic Brand
type Branded<K, T> = K & { readonly: T };

// 3. Define Units
export type Inches = Branded<PrecisionNumber, "Inches">;
export type Millimeters = Branded<PrecisionNumber, "Millimeters">;
export type SquareInches = Branded<PrecisionNumber, "SquareFeet">;

// 4. Factories
export const asInches = (value: number): Inches => toPrecision(value) as Inches;
export const asMillimeters = (value: number): Millimeters => toPrecision(value) as Millimeters;

//5. Conversion Logic (1 inch = 25.4 mm) Divide for mm -> inches. Multiply for inches -> mm.
export const mmToInches = (mm: Millimeters): Inches => {
    const CONSTANT_25_4 = toPrecision(25.4);
    return mm.dividedBy(CONSTANT_25_4) as Inches;
}

// 6. Output Helper
export const formatArea = (value: SquareInches): string => value.toFixed(4);
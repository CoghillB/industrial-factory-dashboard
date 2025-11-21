// lib/types.ts
import { toPrecision, PrecisionNumber } from "./math";

// Generic Brand Helper
type Branded<K, T> = K & { readonly brand: T };

// Definde our Physcial Units
export type Feet = Branded<PrecisionNumber, "Feet">;
export type Amps = Branded<PrecisionNumber, "Amps">;
export type Ohms = Branded<PrecisionNumber, "Ohms">;
export type Volts = Branded<PrecisionNumber, "Volts">;

// Factories (The ONLY place raw numbers become Units)
export const asFeet = (val: number): Feet => toPrecision(val) as Feet;
export const asAmps = (val: number): Amps => toPrecision(val) as Amps;
export const asOhms = (val: number): Ohms => toPrecision(val) as Ohms;

// Output Helper (to get a string back for the UI)
export const formatVolts = (val: Volts): string => val.toFixed(2);
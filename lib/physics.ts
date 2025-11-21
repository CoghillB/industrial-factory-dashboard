// lib/physics.ts
import { toPrecision } from "./math";
import { Feet, Amps, Ohms, Volts } from "./types";

/**
 * Calculates Voltage Drop for a single-phase circuit.
 * Formula: (2 * Length * Resistance * Current) / 1000
 * * Note: Resistance is often given in Ohms/1000ft, so we divide by 1000.
 */

export const calculateVoltageDrop = (
    length: Feet,
    current: Amps,
    resistance: Ohms
): Volts => {
    // Even the constant '2' and '1000' must be precise
    const CONSTANT_TWO = toPrecision(2);
    const PER_1000_FT = toPrecision(1000);

    // Perform the math: (2 * Length * Resistance * Current) / 1000
    // Notice we don't use statndard number operations anywhere
    const numerator = CONSTANT_TWO.times(length).times(resistance).times(current);
    const result = numerator.dividedBy(PER_1000_FT);

    // Math can be trusted to return the correct type so we cast it to Volts
    return result as Volts;
}

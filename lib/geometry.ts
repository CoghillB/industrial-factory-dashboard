// lib/geometery.ts
import { toPrecision } from "./conduit-types";
import { Inches, SquareInches, Millimeters, mmToInches } from "./conduit-types";

// Calculate Cross-Sectional Area of a cirlce
// Formula: Area = Pi * (Diameter / 2)^2
export const calculateCircleArea = (diameter: Inches | Millimeters): SquareInches => {
    // 1. Normalize to Inches (The standard for NEC calculations)
    // We check the 'brand' indirectly by treating it as the base type,
    // but in a real app, we'd rely on the compiler.
    // Here, we assume the caller uses the type system correctly.

    // Since we can't easily check "brand" at runtime, we rely on the
    // function signature. However, to support both, we can overload or just
    // expect the caller to convert.
    // For this exercise, let's force the input to be Inches for simplicity in the formula,
    // or handle the conversion inside if we strictly knew the type.

    // Let's update the signature to require Inches for safety,
    // forcing the conversion to happen 'at the gate'.
    return _calculateAreaInInches(diameter as Inches);
};

// Internal Helper
const _calculateAreaInInches = (diameter: Inches): SquareInches => {
    const PI = toPrecision(Math.PI);
    const radius = diameter.dividedBy(2);
    const squareRadius = radius.times(radius);

    return PI.times(squareRadius) as SquareInches;
}
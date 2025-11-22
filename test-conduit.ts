// test-conduit.ts
// Test script to verify conversion and area calculations

import { asMillimeters, formatArea, mmToInches } from "./lib/conduit-types";
import { calculateCircleArea } from "./lib/geometry";

console.log("=== Conduit Geometry Test ===\n");

// Scenario: Wire with diameter of 25.4 mm
const wireDiameterMm = asMillimeters(25.4);
console.log(`Input: Wire diameter = 25.4 mm`);

// Step 1: Convert to inches
const wireDiameterInches = mmToInches(wireDiameterMm);
console.log(`Conversion: 25.4 mm = ${wireDiameterInches.toString()} inches`);
console.log(`Expected: 1.0 inch\n`);

// Step 2: Calculate cross-sectional area
const area = calculateCircleArea(wireDiameterInches);
console.log(`Area Calculation: π × (diameter/2)²`);
console.log(`Area = π × (0.5)²`);
console.log(`Area = ${formatArea(area)} square inches`);
console.log(`Expected: ~0.7854 square inches\n`);

// Verify results
const isConversionCorrect = wireDiameterInches.equals(1.0);
const expectedArea = Math.PI * Math.pow(0.5, 2);
const isAreaCorrect = Math.abs(parseFloat(area.toString()) - expectedArea) < 0.0001;

console.log("=== Test Results ===");
console.log(`✓ Conversion Test: ${isConversionCorrect ? "PASSED" : "FAILED"}`);
console.log(`✓ Area Test: ${isAreaCorrect ? "PASSED" : "FAILED"}`);

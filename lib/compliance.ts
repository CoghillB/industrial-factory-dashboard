import { asInches as asInchesFactory, asMillimeters as asMillimetersFactory, mmToInches as mmToInchesFunc } from './conduit-types';
import { calculateCircleArea } from "./geometry";
import { getFillStrategy as getStrategyFactory } from "./nec-strategy";

export type ComplianceResult = {
    isCompliant: boolean;
    actualFillPercentage: string;
    maxAllowedPercentage: number;
    totalWireArea: string;
    conduitArea: string;
};

// Core logic: Checks is the bundle fits legally
export const checkConduitCompliance = (conduitIDInches: number, wireODMillimeters: number, wireCount: number, necYear: '2020' | '2026'): ComplianceResult => {
    // 1. Safety Check: Convert Inputs to Branded Types
    const conduitId = asInchesFactory(conduitIDInches);
    const wireOdMm = asMillimetersFactory(wireODMillimeters);

    // 2. Normalize Units (The Metric clash solved)
    const wireOdInches = mmToInchesFunc(wireOdMm);

    // 3. Calculate Physics (Geometry)
    const singleWireArea = calculateCircleArea(wireOdInches);
    const totalWireArea = singleWireArea.times(wireCount);
    const totalConduitArea = calculateCircleArea(conduitId);

    // 4. Calculate Actual Fill %
    // (WireArea / ConduitArea) * 100
    const fillRatio = totalWireArea.dividedBy(totalConduitArea);
    const actualFillPercent = fillRatio.times(100);

    // 5. Consult the NEC Rule Engine (Strategy)
    const strategy = getStrategyFactory(necYear);
    const maxAllowedPercent = strategy.getMaxFillPercentage(wireCount);

    // 6. The verdict
    // We use standard comparison. For high precision, we could use decimal.js .lte()
    const isCompliant = actualFillPercent.lte(maxAllowedPercent);

    return {
        isCompliant,
        actualFillPercentage: actualFillPercent.toFixed(2),
        maxAllowedPercentage: maxAllowedPercent,
        totalWireArea: totalConduitArea.toFixed(4),
        conduitArea: totalConduitArea.toFixed(4)
    };
}
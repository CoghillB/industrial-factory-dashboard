// lib/nex-strategy

// 1. Interface (The Contract)
// Every NEC revision must answer this one question.
export interface ConduitFillStrategy {
    getMaxFillPercentage(conductorCount: number): number;
}

// Strategy A: NEC 2020 (Current Standard)
class NEX2020Standard implements ConduitFillStrategy {
    getMaxFillPercentage(count: number): number {
        if (count === 1) return 53;
        if (count === 2) return 31;
        return 40;
    }
}

// Strategy B: 2026 Future Standards
class NEC2026Experimental implements ConduitFillStrategy {
    getMaxFillPercentage(conductorCount: number): number {
        if (conductorCount === 1) return 53;
        if (conductorCount === 2) return 35; // <--- Regulation Change
        return 40;
    }
}

export const getFillStrategy = (year: '2020' | '2026'): ConduitFillStrategy => {
    switch (year) {
        case '2026':
            return new NEC2026Experimental();
        case '2020':
        default:
            return new NEX2020Standard();
    }
};
# Industrial Feeder Monitor

A Next.js application for industrial electrical monitoring featuring real-time telemetry, voltage drop calculations, and conduit fill compliance checking.

## Features

### 1. **Live Feeder Status Monitor**
Real-time amperage visualization using Chart.js with simulated telemetry data (375-425A range).

### 2. **Voltage Drop Calculator**
Server-side calculation with:
- **Branded Types** for type safety (Feet, Amps, Ohms, Volts)
- **Decimal.js** for high-precision arithmetic
- **Zod** validation for input sanitization
- Formula: `V_drop = (2 × L × R × I) / 1000`

### 3. **Conduit Fill Visualizer**
NEC compliance checker supporting:
- **NEC 2020** and **NEC 2026** standards
- Strategy pattern for version-specific rules
- Metric to imperial conversion (mm → inches)
- Visual canvas-based fill representation

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 4
- **Math:** Decimal.js (20-digit precision)
- **Validation:** Zod 4
- **Charts:** Chart.js 4.5

## Project Structure

```
factory-feeder/
├── app/
│   ├── page.tsx              # Main dashboard
│   └── actions/
│       └── calculate.ts      # Server action for voltage drop
├── components/
│   ├── AmperageChart.tsx     # Real-time chart component
│   └── ConduitVisualizer.tsx # Canvas-based conduit display
├── lib/
│   ├── physics.ts            # Voltage drop calculations
│   ├── types.ts              # Branded types for electrical units
│   ├── math.ts               # Precision number utilities
│   ├── conduit-types.ts      # Geometric units (Inches, mm)
│   ├── geometry.ts           # Circle area calculations
│   ├── nec-strategy.ts       # NEC standard implementations
│   └── compliance.ts         # Conduit fill compliance logic
└── tests/
    ├── test-conduit.ts       # Geometry conversion tests
    ├── test-compliance.ts    # NEC compliance tests
    └── test-strategy.ts      # Strategy pattern tests
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the dashboard.

### Run Tests

```bash
npx tsx test-conduit.ts       # Test mm→inch conversion & area
npx tsx test-compliance.ts    # Test NEC 2020/2026 compliance
npx tsx test-strategy.ts      # Test strategy pattern
```

## Key Concepts

### Branded Types

Type-safe units prevent unit confusion:

```typescript
type Feet = Branded<PrecisionNumber, "Feet">;
type Amps = Branded<PrecisionNumber, "Amps">;
```

### Strategy Pattern

Swappable NEC compliance rules:

```typescript
const strategy = getFillStrategy('2020'); // or '2026'
const maxFill = strategy.getMaxFillPercentage(wireCount);
```

### High-Precision Math

All calculations use Decimal.js (20-digit precision) to avoid floating-point errors.

## Example Calculations

**Voltage Drop:**

- Length: 500 ft
- Current: 400 A
- Resistance: 0.029 Ω/kft
- Result: 11.60 V

**Conduit Fill:**

- Conduit ID: 1.0 inch
- Wire OD: 10.3 mm
- Wire Count: 2
- Fill: 32.89%
- NEC 2020: FAIL (31% limit)
- NEC 2026: PASS (35% limit)

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [NEC 2020 Standards](https://www.nfpa.org/codes-and-standards/all-codes-and-standards/list-of-codes-and-standards/detail?code=70)
- [Decimal.js Documentation](https://mikemcl.github.io/decimal.js/)

## License

MIT

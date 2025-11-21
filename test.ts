// Temporary test
import { asFeet, asAmps, asOhms, formatVolts } from './lib/types';
import { calculateVoltageDrop } from './lib/physics';

const len = asFeet(500);   // 500 ft run
const amps = asAmps(400);  // 400 Amps
const res = asOhms(0.029); // 0.029 Ohms (typical for 500 kcmil copper)

const drop = calculateVoltageDrop(len, amps, res);
console.log(`Voltage Drop: ${formatVolts(drop)} V`);
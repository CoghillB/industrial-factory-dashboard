// app/actions/calculate.ts
'user server'; // <--- Critical: This ensures the code NEVER runs on the client side

import { calculateVoltageDrop } from "@/lib/physics";
import { asAmps, asFeet, asOhms, formatVolts } from "@/lib/types";
import { z } from "zod";

// Define the Validation Schema
// We use Zod to ensure we don't pass garbage to our physics engine
const VoltageDropSchema = z.object({
    length: z.number().positive("Length must be a positive number"),
    current: z.number().nonnegative("Current cannot be negative"),
    resistance: z.number().positive("Resistance must be a positive number"),
});

// Define the response type
export type CalculationResult = {
    success: boolean;
    data?: string; // The formatted voltage string
    error?: string;
};

/**
 * The Server Action
 * Next.js handles the transport layer. We just receive FormData.
 */
export async function calculateVoltageDropAction(prevState: CalculationResult, formData: FormData): Promise<CalculationResult> {
    // A. Extract Raw Values
    // FormData values are always strings/files, so we convert to Number first
    const rawInput = {
        length: Number(formData.get("length")),
        current: Number(formData.get("current")),
        resistance: Number(formData.get("resistance")),
    };

    // B. Validate Input (Server-Side Validation is Mandatory)
    const validation = VoltageDropSchema.safeParse(rawInput);

    if (!validation.success) {
        // Return the first error message found
        return { success: false, error: validation.error.issues[0].message };
    }

    // C. Perform Calculation
    try {
        const { length, current, resistance } = validation.data;

        // Convert raw numbers to Branded Types using our factories from lib/types.ts
        const safeLength = asFeet(length);
        const safeCurrent = asAmps(current);
        const safeResistance = asOhms(resistance);

        // Run the Math
        const resultsVolts = calculateVoltageDrop(safeLength, safeCurrent, safeResistance);

        // Return only safe string, keeping math details hidden
        return { success: true, data: formatVolts(resultsVolts) };
    } catch (err) {
        console.error("Calculation error:", err);
        return { success: false, error: "Internal calculation error." };
    }




};
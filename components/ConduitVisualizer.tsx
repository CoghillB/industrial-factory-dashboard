// components/ConduitVisualizer.tsx
'use client'

import { useEffect, useRef } from 'react';

type Props = {
    conduitIDInches: number;
    fillPercentage: number; // 0 to 100
    isCompliant: boolean;
};

export default function ConduitVisualizer({ conduitIDInches, fillPercentage, isCompliant }: Props) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // 1. Setup Canvas
        const width = canvas.width;
        const height = canvas.height;
        const centerX = width / 2;
        const centerY = height / 2;

        // Clear previous frame
        ctx.clearRect(0, 0, width, height);

        // 2. Define Scale (Fit conduit into canvas with padding)
        // If conduit is 1 inch or 4 inches, it should always fill ~80% of the canvas
        const maxRadius = (Math.min(width, height) / 2) * 0.9;

        // 3. Draw Conduit (Outer Shell)
        ctx.beginPath();
        ctx.arc(centerX, centerY, maxRadius, 0, 2 * Math.PI);
        ctx.fillStyle = '#e5e7eb'; // Gray-200
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.strokeStyle = '#374151'; // Gray-700
        ctx.stroke();

        // 4. Draw "Filled Area" (The Liquid Fill visualization)
        // We visualize the Total Wire Area as a single central blob to show density
        // Area = pi * r^2  =>  r = sqrt(Area / pi)
        // We know Fill % = (WireArea / ConduitArea)
        // So WireRadius = ConduitRadius * sqrt(Fill%)

        const fillRatio = Math.min(fillPercentage, 100) / 100;
        const wireBlobRadius = maxRadius * Math.sqrt(fillRatio);

        ctx.beginPath();
        ctx.arc(centerX, centerY, wireBlobRadius, 0, 2 * Math.PI);

        // Color Logic: Green if safe, Red if violation
        ctx.fillStyle = isCompliant ? 'rgba(34, 197, 94, 0.6)' : 'rgba(239, 68, 68, 0.6)';
        ctx.fill();
        ctx.strokeStyle = isCompliant ? '#15803d' : '#b91c1c';
        ctx.stroke();

        // 5. Text Label
        ctx.fillStyle = '#1f2937';
        ctx.font = 'bold 16px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${fillPercentage}% Fill`, centerX, centerY + wireBlobRadius + 20);

    }, [conduitIDInches, fillPercentage, isCompliant]);

    return (
        <div className="flex flex-col items-center">
            <h3 className="text-sm font-semibold text-gray-600 mb-2">Cross-Section View</h3>
            <canvas
                ref={canvasRef}
                width={300}
                height={300}
                className="border rounded-lg bg-white shadow-sm"
            />
        </div>
    );
}
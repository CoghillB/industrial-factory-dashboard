// components/AmperageChart.tsx
'use client';

import { CategoryScale, Chart, Filler, Legend, LinearScale, LineController, LineElement, PointElement, Title, Tooltip } from 'chart.js';
import { useEffect, useRef } from "react";

// Register Chart.js components (Required for Next.js 13+)
Chart.register(CategoryScale, LinearScale, LineController, PointElement, LineElement, Title, Tooltip, Legend, Filler);

export default function AmperageChart() {
    const chartRef = useRef<Chart | null>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        if (!canvasRef.current) return;

        // 1. Initialize Chart (Canvas Mode)
        // We use a simple index-based x-axis for the demo
        chartRef.current = new Chart(canvasRef.current, {
            type: 'line',
            data: {
                labels: [], // Time labels
                datasets: [{
                    label: 'Feeder Amperage (Live)',
                    data: [],
                    borderColor: '#rgb(75, 192, 192)',
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    fill: true,
                    tension: 0.4 // Smooth curve
                }]
            },
            options: {
                responsive: true,
                animation: false, // CRITICAL: Disable animations for real-time updates
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 600, // Max Amperage for the chart
                        title: {
                            display: true,
                            text: 'Amperage (A)'
                        }
                    }
                }
            }
        });

        // 2. Simulate Real-Time Data Updates (Mocking the WebSocket Feed)
        let counter = 0;

        const intervalId = setInterval(() => {
            const chart = chartRef.current;
            if (!chart) return;

            // Generate fake "noise" amperage data around 400 amps
            const randomAmp = 400 + (Math.random() * 50 - 25); // 375 to 425 amps
            const timestamp = new Date().toLocaleTimeString();

            // 3. Direct Mutation (Bypass React State)
            chart.data.labels?.push(timestamp);
            chart.data.datasets[0].data.push(randomAmp);

            // 4. Keep last 50 points to avoid memory leaks
            if (chart.data.labels!.length > 50) {
                chart.data.labels!.shift();
                chart.data.datasets[0].data.shift();
            }

            // 5. Efficient Update
            chart.update('none'); // 'none' to skip animation
            counter++;
        }, 100); // Update every 100ms

        return () => {
            clearInterval(intervalId);
            if (chartRef.current) chartRef.current.destroy();
        };
    }, []);

    return (
        <div className="w-full h-64 bg-white p-4 rounded shadow border border-gray-200">
            <canvas ref={canvasRef}></canvas>
        </div>
    );
}
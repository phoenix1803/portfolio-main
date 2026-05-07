"use client";

import React from "react";
import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
} from "chart.js";
import { Radar } from "react-chartjs-2";

ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend
);

export function ChartRadar() {
    const data = {
        labels: ['Algorithms', 'Systems', 'AI Eng', 'UI/UX', 'Vis Art', 'Creative Dev'],
        datasets: [
            {
                label: 'Skill Distribution',
                data: [90, 85, 95, 90, 85, 100],
                backgroundColor: 'rgba(255, 77, 0, 0.15)',
                borderColor: '#ff4d00',
                pointBackgroundColor: '#1a1a1a',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: '#ff4d00',
                borderWidth: 3,
                pointRadius: 4,
                pointHoverRadius: 6,
            },
        ],
    };

    const options = {
        maintainAspectRatio: false,
        scales: {
            r: {
                angleLines: {
                    color: 'rgba(26, 26, 26, 0.1)'
                },
                grid: {
                    color: 'rgba(26, 26, 26, 0.1)'
                },
                pointLabels: {
                    font: {
                        family: "'Space Grotesk', sans-serif",
                        size: 11,
                        weight: "bold" as const
                    },
                    color: '#1a1a1a'
                },
                ticks: {
                    display: false,
                    min: 0,
                    max: 100,
                    stepSize: 20
                }
            }
        },
        plugins: {
            legend: {
                display: false
            },
            tooltip: {
                backgroundColor: '#1a1a1a',
                titleFont: { family: "'Syne', sans-serif" },
                bodyFont: { family: "'Space Grotesk', sans-serif" },
                padding: 10,
                cornerRadius: 0,
                displayColors: false
            }
        }
    };

    return (
        <div className="w-full h-full min-h-[300px]">
            <Radar data={data} options={options} />
        </div>
    );
}

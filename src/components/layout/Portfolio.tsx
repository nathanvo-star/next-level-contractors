"use client";

import { useState, useRef, useEffect } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface ComparisonProps {
    beforeImage: string;
    afterImage: string;
    label: string;
}

const ComparisonSlider = ({ beforeImage, afterImage, label }: ComparisonProps) => {
    const [sliderPosition, setSliderPosition] = useState(50);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleDrag = (event: any, info: any) => {
        if (containerRef.current) {
            const { width } = containerRef.current.getBoundingClientRect();
            const newPos = (info.point.x / width) * 100;
            setSliderPosition(Math.min(100, Math.max(0, newPos)));
        }
    };

    // Simple percentage based clip-path
    const clipPathValue = `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)`;

    return (
        <div className="relative w-full aspect-video rounded-xl overflow-hidden cursor-e-resize group select-none" ref={containerRef}
            onMouseMove={(e) => {
                if (containerRef.current) {
                    const rect = containerRef.current.getBoundingClientRect();
                    const x = e.clientX - rect.left;
                    setSliderPosition((x / rect.width) * 100);
                }
            }}
            onTouchMove={(e) => {
                if (containerRef.current) {
                    const rect = containerRef.current.getBoundingClientRect();
                    const x = e.touches[0].clientX - rect.left;
                    setSliderPosition((x / rect.width) * 100);
                }
            }}
        >
            {/* After Image (Background) */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${afterImage})` }}
            />
            <div className="absolute top-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-xs font-bold uppercase backdrop-blur-sm z-10">
                After
            </div>

            {/* Before Image (Foreground with Clip Path) */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage: `url(${beforeImage})`,
                    clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`
                }}
            >
                <div className="absolute top-4 left-4 bg-black/60 text-white px-3 py-1 rounded-full text-xs font-bold uppercase backdrop-blur-sm">
                    Before
                </div>
            </div>

            {/* Slider Handle */}
            <div
                className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize z-20 shadow-[0_0_10px_rgba(0,0,0,0.5)]"
                style={{ left: `${sliderPosition}%` }}
            >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-electric-cyan rounded-full flex items-center justify-center shadow-lg border-2 border-white">
                    <div className="flex gap-[2px]">
                        <ChevronLeft className="w-3 h-3 text-deep-black" />
                        <ChevronRight className="w-3 h-3 text-deep-black" />
                    </div>
                </div>
            </div>

            {/* Label */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white font-bold">{label}</p>
            </div>
        </div>
    );
};

export function Portfolio() {
    return (
        <section id="portfolio" className="py-24 bg-surface relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-electric-cyan font-bold tracking-wider uppercase mb-2">
                        Our Work
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-display font-bold mb-6 text-white">
                        See the Transformation
                    </h3>
                    <p className="max-w-2xl mx-auto text-gray-400">
                        Swipe to see how we take homes from outdated to outstanding.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        {/* Kitchen Remodel Placeholder */}
                        <ComparisonSlider
                            beforeImage="https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?q=80&w=2070&auto=format&fit=crop" // Old Kitchen
                            afterImage="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?q=80&w=2070&auto=format&fit=crop" // Modern Kitchen
                            label="Kitchen Remodel — Oahu, HI"
                        />
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        {/* Property Restoration Placeholder */}
                        <ComparisonSlider
                            beforeImage="https://images.unsplash.com/photo-1484154218962-a1c429d0c6d7?q=80&w=2074&auto=format&fit=crop" // Old Room
                            afterImage="https://images.unsplash.com/photo-1513694203232-719a280e022f?q=80&w=2069&auto=format&fit=crop" // Modern Living Room
                            label="Full Home Restoration — Kailua, HI"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

export function Preloader() {
    const [isLoading, setIsLoading] = useState(true);
    const [counter, setCounter] = useState(0);

    useEffect(() => {
        // Counter animation
        const interval = setInterval(() => {
            setCounter((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    return 100;
                }
                return prev + 1;
            });
        }, 20); // 2 seconds total roughly

        // Completion timer
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2500);

        return () => {
            clearInterval(interval);
            clearTimeout(timer);
        };
    }, []);

    return (
        <AnimatePresence mode="wait">
            {isLoading && (
                <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden pointer-events-none">
                    {/* Top Panel - Slides Up */}
                    <motion.div
                        initial={{ y: 0 }}
                        exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
                        className="absolute top-0 left-0 w-full h-1/2 bg-deep-black z-40"
                    >
                        {/* Subtle Grid Pattern - Top */}
                        <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px]" />
                    </motion.div>

                    {/* Bottom Panel - Slides Down */}
                    <motion.div
                        initial={{ y: 0 }}
                        exit={{ y: "100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
                        className="absolute bottom-0 left-0 w-full h-1/2 bg-deep-black z-40"
                    >
                        {/* Subtle Grid Pattern - Bottom */}
                        <div className="absolute inset-0 opacity-[0.05] bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:40px_40px]" />
                    </motion.div>

                    {/* Content Container - Stays centered until exit opacity */}
                    <motion.div
                        exit={{ opacity: 0, transition: { duration: 0.3 } }}
                        className="relative z-50 flex flex-col items-center justify-center"
                    >
                        {/* Logo with Blur-to-Focus */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="mb-8"
                        >
                            <Logo className="h-[120px] w-auto" />
                        </motion.div>

                        {/* Laser Level Line */}
                        <div className="relative w-[200px] h-[2px] bg-white/10 overflow-hidden mb-2">
                            <motion.div
                                initial={{ width: "0%" }}
                                animate={{ width: "100%" }}
                                transition={{ duration: 2, ease: "easeInOut" }}
                                className="absolute top-0 left-0 h-full bg-electric-cyan shadow-[0_0_15px_rgba(0,229,255,1)]"
                            />
                        </div>

                        {/* Percentage Counter */}
                        <div className="font-mono text-electric-cyan text-sm tracking-widest">
                            {counter}%
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}

"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";

export function Preloader() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2500); // Adjust timing as needed
        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-deep-black"
                >
                    <div className="relative">
                        {/* Logo */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5 }}
                            className="relative z-10"
                        >
                            <div className="flex flex-col items-center gap-4">
                                <Logo className="scale-150" />
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: "100%" }}
                                    transition={{ delay: 0.5, duration: 1, ease: "easeInOut" }}
                                    className="h-1 bg-electric-cyan rounded-full mt-4"
                                />
                            </div>
                        </motion.div>

                        {/* Laser Scan Effect */}
                        <motion.div
                            initial={{ top: "0%" }}
                            animate={{ top: "100%" }}
                            transition={{ duration: 1.5, ease: "linear", repeat: Infinity }}
                            className="absolute left-0 right-0 h-[2px] bg-electric-cyan shadow-[0_0_20px_rgba(0,229,255,0.8)] z-20"
                            style={{ width: "150%", left: "-25%" }}
                        />

                        {/* Background Grid for Tron effect */}
                        <div className="absolute inset-0 -z-10 opacity-20 bg-[linear-gradient(rgba(0,229,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px]" />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

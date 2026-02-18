"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, ChevronRight } from "lucide-react";

export function Hero() {
    return (
        <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden bg-deep-black">
            {/* Background Image Placeholder - Replace with Teal Kitchen Image */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center opacity-40 bg-no-repeat"
                style={{
                    backgroundImage: "url('/Photos/Teal_kitchen_.jpg')", // Updated: Real Asset
                }}
            >
                <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-deep-black/60 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-deep-black via-transparent to-deep-black" />
            </div>

            {/* Grid Overlay for "Tron" feel */}
            <div className="absolute inset-0 z-0 opacity-20 pointer-events-none bg-[linear-gradient(rgba(0,229,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,229,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_100%)]" />

            {/* Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-6"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-electric-cyan/10 border border-electric-cyan/20 text-electric-cyan text-sm font-bold tracking-wider mb-4 uppercase backdrop-blur-sm">
                            Oahu's Premier General Contractor
                        </span>
                    </motion.div>

                    <h1 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white tracking-tight leading-tight">
                        Transform Your Home <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-electric-cyan to-sky-blue">
                            With Next Level Design
                        </span>
                    </h1>

                    <p className="max-w-2xl mx-auto text-lg md:text-xl text-gray-300 leading-relaxed">
                        From outdated kitchens to dream renovations — we bring your vision to life.
                        Serving all of Oahu with quality craftsmanship and honest communication.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
                        <Link href="#contact">
                            <Button className="h-14 px-8 text-lg bg-electric-cyan text-deep-black font-bold hover:bg-electric-cyan/90 shadow-[0_0_20px_rgba(0,229,255,0.4)] transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,229,255,0.6)] w-full sm:w-auto">
                                Get Your Free Estimate
                                <ChevronRight className="ml-2 w-5 h-5" />
                            </Button>
                        </Link>
                        <a href="tel:1234567890" className="w-full sm:w-auto">
                            <Button variant="outline" className="h-14 px-8 text-lg border-white/20 text-white hover:bg-white/10 hover:border-electric-cyan/50 hover:text-electric-cyan w-full">
                                <Phone className="mr-2 w-5 h-5" />
                                Call Now
                            </Button>
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
            >
                <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-2">
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="w-1 h-1 bg-electric-cyan rounded-full"
                    />
                </div>
            </motion.div>
        </section>
    );
}

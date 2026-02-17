"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Hammer, MessageSquare } from "lucide-react";

const valueProps = [
    {
        icon: ShieldCheck,
        title: "Licensed & Trusted",
        description: "Oahu's trusted local contractor. Fully bonded and insured for your peace of mind.",
    },
    {
        icon: Hammer,
        title: "Quality Craftsmanship",
        description: "Uncompromising attention to detail on every project, from custom builds to full renovations.",
    },
    {
        icon: MessageSquare,
        title: "Free Estimates",
        description: "Honest communication and transparent pricing. No obligation, no pressure.",
    },
];

export function About() {
    return (
        <section id="about" className="py-24 bg-surface text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    {/* Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-electric-cyan font-bold tracking-wider uppercase mb-2">
                            Who We Are
                        </h2>
                        <h3 className="text-3xl md:text-4xl font-display font-bold mb-6">
                            Building Trust, One Home at a Time
                        </h3>
                        <div className="space-y-4 text-gray-400 leading-relaxed">
                            <p>
                                Next Level Contractors Hawaii is a locally owned general contracting company serving homeowners across Oahu. Founded by Corey Dennison, we specialize in turning outdated spaces into modern, functional homes.
                            </p>
                            <p>
                                We believe in collaboration — working closely with every family to bring their unique vision to life. From kitchen remodels to full property restorations, we take pride in quality craftsmanship and honest communication from start to finish.
                            </p>
                        </div>
                    </motion.div>

                    {/* Value Props Grid */}
                    <div className="grid gap-8">
                        {valueProps.map((prop, index) => (
                            <motion.div
                                key={prop.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="flex gap-4 p-6 rounded-lg bg-deep-black border border-white/5 hover:border-electric-cyan/30 transition-colors group"
                            >
                                <div className="flex-shrink-0">
                                    <prop.icon className="w-8 h-8 text-electric-cyan group-hover:scale-110 transition-transform duration-300" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg mb-2 text-white group-hover:text-electric-cyan transition-colors">
                                        {prop.title}
                                    </h4>
                                    <p className="text-gray-400 text-sm">
                                        {prop.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

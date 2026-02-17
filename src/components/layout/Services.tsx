"use client";

import { motion } from "framer-motion";
import { Utensils, Bath, Umbrella, Home, Hammer, Ruler } from "lucide-react";

const services = [
    {
        icon: Utensils,
        title: "Kitchen Remodels",
        description: "Complete kitchen transformations including cabinets, countertops, flooring, backsplash, and layout redesigns.",
    },
    {
        icon: Bath,
        title: "Bathroom Renovations",
        description: "Modern bathroom upgrades from tile work to full gut renovations.",
    },
    {
        icon: Umbrella,
        title: "Outdoor Structures",
        description: "Custom lanais, covered patios, decks, and outdoor living spaces built for Hawaii's lifestyle.",
    },
    {
        icon: Home,
        title: "Full Property Renovations",
        description: "Whole-home restoration and remodeling for multi-generational family properties.",
    },
    {
        icon: Hammer,
        title: "Finish Work",
        description: "Detail-oriented finish carpentry, trim, and final touches that elevate every project.",
    },
    {
        icon: Ruler,
        title: "Custom Builds",
        description: "Unique builds tailored to your property and lifestyle needs.",
    },
];

export function Services() {
    return (
        <section id="services" className="py-24 bg-deep-black text-white relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-electric-cyan/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-electric-cyan font-bold tracking-wider uppercase mb-2">
                        Our Expertise
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-display font-bold mb-6">
                        Services We Offer
                    </h3>
                    <p className="max-w-2xl mx-auto text-gray-400">
                        From concept to completion, we handle every aspect of your renovation with precision and care.
                    </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {services.map((service, index) => (
                        <motion.div
                            key={service.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="group relative p-8 rounded-2xl bg-surface border border-white/5 hover:border-electric-cyan/50 overflow-hidden transition-colors"
                        >
                            <div className="absolute inset-0 bg-gradient-to-b from-electric-cyan/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            <div className="relative z-10">
                                <div className="w-14 h-14 rounded-full bg-deep-black border border-white/10 flex items-center justify-center mb-6 group-hover:border-electric-cyan group-hover:shadow-[0_0_15px_rgba(0,229,255,0.3)] transition-all duration-300">
                                    <service.icon className="w-7 h-7 text-white group-hover:text-electric-cyan transition-colors" />
                                </div>

                                <h4 className="text-xl font-bold mb-3 text-white group-hover:text-electric-cyan transition-colors">
                                    {service.title}
                                </h4>

                                <p className="text-gray-400 leading-relaxed group-hover:text-gray-300">
                                    {service.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
    {
        quote: "The kitchen came out amazing. Corey and his team were professional and easy to work with. Highly recommend!",
        author: "Happy Homeowner",
        location: "Oahu",
    },
    {
        quote: "They took our outdated family property and completely transformed it. The attention to detail was incredible.",
        author: "Local Family",
        location: "Oahu",
    },
    {
        quote: "Simplicity will always look good, no matter where it is. Quality craftsmanship from start to finish.",
        author: "Satisfied Client",
        location: "Oahu",
    },
];

export function Testimonials() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % testimonials.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section id="testimonials" className="py-24 bg-deep-black relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-electric-cyan font-bold tracking-wider uppercase mb-2">
                        Client Stories
                    </h2>
                    <h3 className="text-3xl md:text-5xl font-display font-bold mb-12 text-white">
                        What Our Clients Say
                    </h3>
                </motion.div>

                <div className="max-w-4xl mx-auto bg-surface border border-white/5 rounded-2xl p-8 md:p-12 relative">
                    <Quote className="absolute top-8 left-8 text-electric-cyan/20 w-12 h-12 rotate-180" />

                    <div className="h-[200px] flex items-center justify-center relative">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentIndex}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.5 }}
                                className="space-y-6"
                            >
                                <div className="flex justify-center gap-1 mb-6">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 text-electric-cyan fill-electric-cyan" />
                                    ))}
                                </div>

                                <p className="text-xl md:text-2xl font-medium text-white italic leading-relaxed">
                                    "{testimonials[currentIndex].quote}"
                                </p>

                                <div>
                                    <div className="font-bold text-white text-lg">
                                        {testimonials[currentIndex].author}
                                    </div>
                                    <div className="text-electric-cyan text-sm">
                                        {testimonials[currentIndex].location}
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="flex justify-center gap-2 mt-8">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`w-3 h-3 rounded-full transition-colors duration-300 ${index === currentIndex ? "bg-electric-cyan" : "bg-white/20 hover:bg-white/40"
                                    }`}
                                aria-label={`Go to testimonial ${index + 1}`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

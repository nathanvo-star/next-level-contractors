"use client";

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Instagram, MapPin, Send, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Contact() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1500));

        setIsSubmitting(false);
        setIsSuccess(true);
    };

    return (
        <section id="contact" className="py-24 bg-deep-black relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-electric-cyan/5 to-transparent pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2 className="text-electric-cyan font-bold tracking-wider uppercase mb-2">
                            Get Started
                        </h2>
                        <h3 className="text-3xl md:text-5xl font-display font-bold mb-6 text-white">
                            Ready to Transform Your Home?
                        </h3>
                        <p className="text-gray-400 text-lg mb-8">
                            Get your free, no-obligation estimate today. We'd love to hear about your project and help bring your vision to life.
                        </p>

                        <div className="space-y-6">
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 rounded-full bg-surface border border-white/10 flex items-center justify-center text-electric-cyan">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Call Us Directly</p>
                                    <a href="tel:8085540894" className="text-xl font-bold text-white hover:text-electric-cyan transition-colors">
                                        808-554-0894
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 rounded-full bg-surface border border-white/10 flex items-center justify-center text-electric-cyan">
                                    <Instagram className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Follow Our Work</p>
                                    <a href="https://www.instagram.com/nextlevelcontractorshi" target="_blank" rel="noopener noreferrer" className="text-xl font-bold text-white hover:text-electric-cyan transition-colors">
                                        @nextlevelcontractorshi
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 rounded-full bg-surface border border-white/10 flex items-center justify-center text-electric-cyan">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-gray-400">Service Area</p>
                                    <p className="text-xl font-bold text-white">
                                        Proudly Serving All of Oahu
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="bg-surface border border-white/5 rounded-2xl p-8 shadow-2xl"
                    >
                        {isSuccess ? (
                            <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                                <div className="w-16 h-16 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mb-4">
                                    <CheckCircle2 className="w-8 h-8" />
                                </div>
                                <h4 className="text-2xl font-bold text-white">Message Sent!</h4>
                                <p className="text-gray-400">
                                    Thanks for reaching out. We'll get back to you within 24 hours to discuss your project.
                                </p>
                                <Button
                                    onClick={() => setIsSuccess(false)}
                                    variant="outline"
                                    className="mt-6 border-white/10 text-white hover:text-electric-cyan"
                                >
                                    Send Another Message
                                </Button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="space-y-2">
                                    <label htmlFor="name" className="text-sm font-bold uppercase tracking-wider text-gray-400">Full Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        required
                                        className="w-full bg-deep-black border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-electric-cyan focus:ring-1 focus:ring-electric-cyan transition-all"
                                        placeholder="John Doe"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="phone" className="text-sm font-bold uppercase tracking-wider text-gray-400">Phone Number</label>
                                        <input
                                            type="tel"
                                            id="phone"
                                            required
                                            className="w-full bg-deep-black border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-electric-cyan focus:ring-1 focus:ring-electric-cyan transition-all"
                                            placeholder="(123) 456-7890"
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="email" className="text-sm font-bold uppercase tracking-wider text-gray-400">Email Address</label>
                                        <input
                                            type="email"
                                            id="email"
                                            required
                                            className="w-full bg-deep-black border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-electric-cyan focus:ring-1 focus:ring-electric-cyan transition-all"
                                            placeholder="john@example.com"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="projectType" className="text-sm font-bold uppercase tracking-wider text-gray-400">Project Type</label>
                                    <select
                                        id="projectType"
                                        required
                                        className="w-full bg-deep-black border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-electric-cyan focus:ring-1 focus:ring-electric-cyan transition-all appearance-none"
                                        defaultValue=""
                                    >
                                        <option value="" disabled>Select a project type...</option>
                                        <option value="kitchen">Kitchen Remodel</option>
                                        <option value="bathroom">Bathroom Renovation</option>
                                        <option value="outdoor">Outdoor Structure (Lanai/Patio)</option>
                                        <option value="full">Full Property Renovation</option>
                                        <option value="finish">Finish Work</option>
                                        <option value="custom">Custom Build / Other</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="description" className="text-sm font-bold uppercase tracking-wider text-gray-400">Project Description</label>
                                    <textarea
                                        id="description"
                                        rows={4}
                                        required
                                        className="w-full bg-deep-black border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-electric-cyan focus:ring-1 focus:ring-electric-cyan transition-all"
                                        placeholder="Tell us about your vision..."
                                    />
                                </div>

                                <Button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-electric-cyan text-deep-black font-bold h-12 text-lg hover:bg-electric-cyan/90 shadow-[0_0_20px_rgba(0,229,255,0.3)] hover:shadow-[0_0_30px_rgba(0,229,255,0.5)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? (
                                        "Sending..."
                                    ) : (
                                        <>
                                            <Send className="w-5 h-5 mr-2" />
                                            Request My Free Estimate
                                        </>
                                    )}
                                </Button>
                            </form>
                        )}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

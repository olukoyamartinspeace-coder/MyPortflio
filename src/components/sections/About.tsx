"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

export const About = () => {
    const values = [
        { title: "Precision", description: "Every pixel and line of code is meticulously crafted for excellence." },
        { title: "Performance", description: "Lightning-fast experiences that never keep the user waiting." },
        { title: "Innovation", description: "Pushing the boundaries of what's possible on the modern web." },
        { title: "Empathy", description: "Designing with the user's journey and emotions at the core." }
    ];

    return (
        <section className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden" id="about">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Left Side: Story & Values */}
                <div className="space-y-12">
                    <div className="space-y-6">
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-primary font-mono text-sm uppercase tracking-[0.3em]"
                        >
                            The Architect
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-6xl font-heading font-black leading-tight"
                        >
                            Story & <span className="text-glow text-primary">Philosophy</span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-xl text-muted-foreground leading-relaxed max-w-xl"
                        >
                            From a curious tinkerer to a digital architect, my journey has been driven by a relentless pursuit of the overlap between code and art. I believe that every pixel should serve a purpose, and every interaction should feel like magic.
                        </motion.p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
                        {values.map((value, index) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 + index * 0.1 }}
                                className="glass p-6 rounded-2xl border border-white/5 hover:border-primary/30 transition-colors group"
                            >
                                <h3 className="text-primary font-heading font-bold text-lg mb-2 group-hover:text-glow transition-all">{value.title}</h3>
                                <p className="text-sm text-muted-foreground leading-relaxed">{value.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Right Side: Proof of Work Visual */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="relative w-full h-[400px] sm:h-[500px] lg:h-[650px] rounded-3xl overflow-hidden glass border border-white/10 group shadow-2xl"
                >
                    <Image
                        src="/assets/profile.png"
                        alt="Olukoya Martins - Portrait"
                        width={600}
                        height={800}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700 opacity-90"
                    />


                    <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60"></div>

                    {/* Floating Overlay Badge */}
                    <div className="absolute bottom-8 left-8 right-8 glass p-6 rounded-2xl border border-white/10 backdrop-blur-xl">
                        <div className="flex items-center gap-4">
                            <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center animate-pulse">
                                <div className="w-2 h-2 rounded-full bg-primary box-glow"></div>
                            </div>
                            <div>
                                <p className="text-xs font-mono uppercase tracking-widest text-primary">System Status</p>
                                <p className="text-lg font-bold">Always Building.</p>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

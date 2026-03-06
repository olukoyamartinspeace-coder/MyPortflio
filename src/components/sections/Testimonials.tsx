"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export const Testimonials = () => {
    const testimonials = [
        {
            name: "Sarah Chen",
            role: "CTO @ Nebula Labs",
            quote: "Olukoya is a rare talent who can translate complex technical requirements into beautiful, intuitive interfaces. His work on our decentralized platform was game-changing."
        },
        {
            name: "James Wilson",
            role: "Product Manager @ Aether Flow",
            quote: "The level of motion design and attention to detail Olukoya brings to every project is unmatched. He doesn't just build websites; he builds experiences."
        }
    ];

    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="testimonials">
            <div className="space-y-16">
                <div className="text-center space-y-4">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-primary font-mono text-sm uppercase tracking-[0.3em]"
                    >
                        Social Proof
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-heading font-black leading-tight"
                    >
                        Client <span className="text-glow text-primary">Voices</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {testimonials.map((t, index) => (
                        <motion.div
                            key={t.name}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass p-10 rounded-[2rem] border border-white/5 relative group"
                        >
                            <Quote className="absolute top-8 right-10 text-primary/10 group-hover:text-primary/30 transition-colors duration-500" size={60} />
                            <div className="space-y-6 relative z-10">
                                <p className="text-xl text-muted-foreground italic leading-relaxed">
                                    &quot;{t.quote}&quot;
                                </p>
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-full glass border border-primary/20 flex items-center justify-center font-heading font-bold text-primary">
                                        {t.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-white">{t.name}</h4>
                                        <p className="text-xs text-primary/70 font-mono uppercase tracking-widest">{t.role}</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

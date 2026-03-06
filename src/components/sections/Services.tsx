"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, Globe, Rocket, Zap } from "lucide-react";

export const Services = () => {
    const services = [
        {
            title: "Custom Web Apps",
            desc: "Scalable, secure, and high-performance applications built with modern frameworks like Next.js and Node.js.",
            icon: <Cpu size={24} />
        },
        {
            title: "3D Web Experiences",
            desc: "Immersive digital universes using Three.js and WebGL to create memorable brand stories.",
            icon: <Globe size={24} />
        },
        {
            title: "Motion & UI/UX",
            desc: "Bringing interfaces to life with advanced animations and user-centric design principles.",
            icon: <Zap size={24} />
        },
        {
            title: "Performance Audits",
            desc: "Deep analysis and optimization of web performance, ensuring sub-second load times.",
            icon: <Rocket size={24} />
        }
    ];

    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="services">
            <div className="space-y-16">
                <div className="text-center space-y-4">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-primary font-mono text-sm uppercase tracking-[0.3em]"
                    >
                        Offerings
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-5xl font-heading font-black leading-tight"
                    >
                        Specialized <span className="text-glow text-primary">Services</span>
                    </motion.h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((s, index) => (
                        <motion.div
                            key={s.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="glass p-8 rounded-3xl border border-white/5 group hover:border-primary/30 transition-all duration-500"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-primary/5 border border-primary/20 flex items-center justify-center text-primary mb-8 group-hover:scale-110 group-hover:box-glow transition-all duration-500">
                                {s.icon}
                            </div>
                            <h3 className="text-xl font-heading font-bold mb-4 group-hover:text-glow transition-all">{s.title}</h3>
                            <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

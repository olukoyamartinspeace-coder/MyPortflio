"use client";

import React from "react";
import { motion } from "framer-motion";
import { Download, Briefcase, GraduationCap, Award } from "lucide-react";

export const Resume = () => {
    const experience = [
        {
            company: "Quantum Systems",
            role: "Internship Student In Frontend Architect",
            period: "2024 - Present",
            description: "Pioneering the next generation of cloud interfaces using distributed React components and WebGL visualizations."
        },
        {
            company: "Cydertech Research",
            role: "Senior Fullstack Engineer",
            period: "2025 - 2026",
            description: "Developed decentralized data pipelines and collaborated on the core protocol for scientific data exchange."
        }
    ];

    const education = [
        {
            school: "Cyder Tech Institute",
            degree: "B.S. in Computational Design",
            period: "2025 "
        }
    ];

    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="resume">
            <div className="space-y-16">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div className="space-y-4">
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-primary font-mono text-sm uppercase tracking-[0.3em]"
                        >
                            History & Growth
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-5xl font-heading font-black leading-tight"
                        >
                            Experience & <span className="text-glow text-primary">Qualifications</span>
                        </motion.h2>
                    </div>

                    <motion.a
                        href="/resume.pdf"
                        download
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="glass px-8 py-4 rounded-2xl border border-primary/30 flex items-center gap-3 text-primary font-bold group hover:box-glow transition-all"
                    >
                        <Download size={20} className="group-hover:translate-y-1 transition-transform" />
                        Download PDF CV
                    </motion.a>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Experience Column */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="flex items-center gap-3 text-white/50 font-mono text-xs uppercase tracking-widest">
                            <Briefcase size={16} /> Professional Journey
                        </div>
                        <div className="space-y-12 relative before:absolute before:left-[11px] before:top-2 before:bottom-0 before:w-[2px] before:bg-white/5">
                            {experience.map((job, index) => (
                                <motion.div
                                    key={job.company}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: index * 0.1 }}
                                    className="relative pl-12 space-y-3"
                                >
                                    <div className="absolute left-0 top-1 w-6 h-6 rounded-full glass border border-primary/40 flex items-center justify-center">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary box-glow"></div>
                                    </div>
                                    <span className="text-primary/70 text-xs font-mono">{job.period}</span>
                                    <h3 className="text-2xl font-heading font-bold">{job.role} @ <span className="text-primary/90">{job.company}</span></h3>
                                    <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl">{job.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Education & Awards Column */}
                    <div className="space-y-12">
                        <div className="space-y-8">
                            <div className="flex items-center gap-3 text-white/50 font-mono text-xs uppercase tracking-widest">
                                <GraduationCap size={16} /> Education
                            </div>
                            {education.map((edu) => (
                                <div key={edu.school} className="glass p-6 rounded-2xl border border-white/5">
                                    <p className="text-primary/70 text-[10px] font-mono mb-2 uppercase tracking-widest">{edu.period}</p>
                                    <h4 className="text-lg font-bold text-white mb-1">{edu.degree}</h4>
                                    <p className="text-sm text-muted-foreground font-medium">{edu.school}</p>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-8">
                            <div className="flex items-center gap-3 text-white/50 font-mono text-xs uppercase tracking-widest">
                                <Award size={16} /> Recognition
                            </div>
                            <div className="glass p-6 rounded-2xl border border-white/5">
                                <h4 className="text-lg font-bold text-white mb-1">AOTD Finalist 2025</h4>
                                <p className="text-sm text-muted-foreground font-medium text-justify">Awarded for visual excellence and interactive innovation in web design.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

"use client";

import React from "react";
import { motion } from "framer-motion";
import { Download, Briefcase, GraduationCap, Wrench } from "lucide-react";

export const Resume = () => {
    const experience = [
        {
            company: "Shalom, Ogun State",
            role: "Product & Data Operations Manager",
            period: "2026",
            description: "Managed product data and sales records for a custom e-commerce platform, ensuring 100% accuracy in inventory listings. Reviewed user-generated content, categorizing issues by type for the development team. Maintained strict quality control, correcting inconsistencies others missed."
        },
        {
            company: "Cydertech, Ibadan",
            role: "AI Systems & Quality Assurance Trainee",
            period: "2025 - 2026",
            description: "Evaluated AI-generated outputs, identifying inconsistencies against defined success criteria. Tested prompt variations and logged edge-case responses. Maintained a 95%+ accuracy rate in issue reporting while collaborating with senior engineers on failure mode documentation."
        },
        {
            company: "Cybercafe, Ibadan",
            role: "Junior Developer & Systems Tester",
            period: "2024",
            description: "Performed routine system checks and debugged software issues following standardized procedures. Documented technical faults and user complaints in structured reports for resolution."
        }
    ];

    const education = [
        {
            school: "CyderTech, Ibadan",
            degree: "1st Degree in Fullstack Development & Machine Learning",
            period: "2019 - 2025"
        },
        {
            school: "Ijebu Anglican Diocean College, Ogun State",
            degree: "SSCE",
            period: "2019"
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
                                <Wrench size={16} /> Key Skills
                            </div>
                            <div className="glass p-6 rounded-2xl border border-white/5 space-y-4">
                                <div>
                                    <h4 className="text-sm font-bold text-primary mb-2">QA & Testing</h4>
                                    <p className="text-sm text-muted-foreground">Manual data validation, error classification, edge-case detection</p>
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-primary mb-2">AI Familiarity</h4>
                                    <p className="text-sm text-muted-foreground">LLM behavior evaluation across text, image, and audio formats</p>
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-primary mb-2">Data Management</h4>
                                    <p className="text-sm text-muted-foreground">High-volume data entry with zero-error tracking</p>
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-primary mb-2">Technical</h4>
                                    <p className="text-sm text-muted-foreground">Python, SQL, AWS, Git, CI/CD</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

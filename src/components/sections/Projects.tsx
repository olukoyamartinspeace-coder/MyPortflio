"use client";

import React from "react";
import { ExternalLink, Github, Code2, Rocket } from "lucide-react";
import { motion } from "framer-motion";

export const Projects = () => {
    const projects = [
        {
            title: "omniFlows",
            role: "Lead Architect",
            description: "OmniFlow is a next-generation, quantum-resistant decentralized identity and authentication platform built for the BNB Chain ecosystem.",
            tech: ["node.js", "javascript", "html", "css"],
            github: "https://github.com/olukoyamartinspeace-coder/omni-flow",
            live: "#omniflows.sbs",
            caseStudy: "https://github.com/olukoyamartinspeace-coder/omni-flow#readme",
            color: "#00f0ff"
        },
        {
            title: "Booking- Web",
            role: "Fullstack Engineer",
            description: "A premium, modern booking management system for studios and radio stations with a state-of-the-art admin dashboard.",
            tech: ["Html", "CSS", "JAVASCRIPT"],
            github: "https://github.com/olukoyamartinspeace-coder/BOOKING-WEB",
            live: "#",
            caseStudy: "https://github.com/olukoyamartinspeace-coder/BOOKING-WEB#readme",
            color: "#ff00ff"
        },
        {
            title: "Stride UI",
            role: "Frontend Specialist",
            description: "Stride positions itself as Africa's trusted online wholesale marketplace — combining product discovery, secure escrow payments, verified suppliers, and instant negotiation.",
            tech: ["HTML", "css", "javascript"],
            github: "https://github.com/olukoyamartinspeace-coder/STRIDE-uiux",
            live: "#",
            caseStudy: "https://github.com/olukoyamartinspeace-coder/STRIDE-uiux",
            color: "#0044ff"
        },
        {
            title: "Hybrid Trader",
            role: "Backend Architect",
            description: "Real-time high-frequency trading dashboard. A bot that works with any broker for scalping and swing trading.",
            tech: ["Rust", "WASM", "D3.js", "WebSockets"],
            github: "https://github.com/olukoyamartinspeace-coder/HYBRID-TRADING-BOT",
            live: "#",
            caseStudy: "https://github.com/olukoyamartinspeace-coder/HYBRID-TRADING-BOT",
            color: "#7000ff"
        },
        {
            title: "New Era Solar",
            role: "Fullstack Developer",
            description: "The new era of lighting your future with solar — a modern platform for solar energy solutions with a sleek, futuristic design.",
            tech: ["Next.js", "TypeScript", "Tailwind CSS"],
            github: "https://github.com/olukoyamartinspeace-coder/new-era-solar",
            live: "https://new-era-solar-gamma.vercel.app",
            caseStudy: "https://github.com/olukoyamartinspeace-coder/new-era-solar",
            color: "#ffaa00"
        },
        {
            title: "Buildgo",
            role: "Frontend Developer",
            description: "A cinematic, visually immersive website for a construction company featuring smooth transitions and dynamic page layouts.",
            tech: ["HTML", "CSS", "JavaScript"],
            github: "https://github.com/olukoyamartinspeace-coder/Buildgo",
            live: "https://buildgo-nine.vercel.app",
            caseStudy: "https://github.com/olukoyamartinspeace-coder/Buildgo",
            color: "#ff4400"
        },
        {
            title: "Equity Resort",
            role: "Fullstack Developer",
            description: "A premium resort booking and management platform with a refined user experience and modern interface design.",
            tech: ["Next.js", "TypeScript", "Tailwind CSS"],
            github: "https://github.com/olukoyamartinspeace-coder/equity-resort",
            live: "https://equity-resort-theta.vercel.app",
            caseStudy: "https://github.com/olukoyamartinspeace-coder/equity-resort",
            color: "#00cc88"
        },
        {
            title: "CourseVerse",
            role: "Lead Developer",
            description: "A 3D course recommendation web app that uses personality assessments and AI to match students with the right courses and universities.",
            tech: ["Next.js", "TypeScript", "Three.js", "AI"],
            github: "https://github.com/olukoyamartinspeace-coder/sckool",
            live: "#",
            caseStudy: "https://github.com/olukoyamartinspeace-coder/sckool",
            color: "#9900ff"
        },
        {
            title: "Klulead Garden",
            role: "Frontend Developer",
            description: "A clean, modern website for a garden and landscaping business with responsive design and smooth user interactions.",
            tech: ["Next.js", "TypeScript", "Tailwind CSS"],
            github: "https://github.com/olukoyamartinspeace-coder/klulead-garden-website",
            live: "https://klulead-garden-website.vercel.app",
            caseStudy: "https://github.com/olukoyamartinspeace-coder/klulead-garden-website",
            color: "#22cc44"
        },
        {
            title: "Fera's Table",
            role: "Fullstack Developer",
            description: "A premium luxury restaurant website featuring online ordering, catering quotes, menu browsing, and a blog — all with a polished UI/UX.",
            tech: ["Next.js", "TypeScript", "Tailwind CSS"],
            github: "https://github.com/olukoyamartinspeace-coder/fera-table",
            live: "https://fera-table.vercel.app",
            caseStudy: "https://github.com/olukoyamartinspeace-coder/fera-table",
            color: "#ff2266"
        }
    ];

    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="projects">
            <div className="space-y-16">
                {/* Section Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                    <div className="space-y-4">
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            className="text-primary font-mono text-sm uppercase tracking-[0.3em]"
                        >
                            Selected Works
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-4xl md:text-6xl font-heading font-black leading-tight"
                        >
                            Digital <span className="text-glow text-primary">Dimensions</span>
                        </motion.h2>
                    </div>
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="pb-2"
                    >
                        <p className="text-muted-foreground max-w-sm text-lg">
                            Exploring the boundaries of interaction through code, art, and emerging technologies.
                        </p>
                    </motion.div>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.title}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ delay: index * 0.1, duration: 0.8 }}
                            className="group relative"
                        >
                            <div className="absolute -inset-0.5 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-[2rem] blur opacity-0 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>

                            <div className="relative glass p-8 md:p-10 rounded-[2rem] border border-white/5 h-full flex flex-col justify-between hover:border-primary/20 transition-all duration-500 overflow-hidden">
                                {/* Decorative background element */}
                                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-64 h-64 bg-primary/5 blur-[100px] rounded-full pointer-events-none group-hover:bg-primary/10 transition-colors duration-700"></div>

                                <div className="space-y-6 relative z-10">
                                    <div className="flex items-start justify-between">
                                        <div className="space-y-1">
                                            <h3 className="text-3xl font-heading font-bold text-white group-hover:text-glow transition-all">
                                                {project.title}
                                            </h3>
                                            <p className="text-primary/70 text-xs font-mono uppercase tracking-[0.2em]">
                                                {project.role}
                                            </p>
                                        </div>
                                        <div className="flex gap-4">
                                            <a href={project.github} className="text-muted-foreground hover:text-white transition-colors">
                                                <Github size={20} />
                                            </a>
                                            <a href={project.live} className="text-muted-foreground hover:text-white transition-colors">
                                                <ExternalLink size={20} />
                                            </a>
                                        </div>
                                    </div>

                                    <p className="text-muted-foreground leading-relaxed text-lg lg:max-w-[90%]">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-3 mt-4">
                                        {project.tech.map((t) => (
                                            <span
                                                key={t}
                                                className="px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono uppercase tracking-widest text-primary/80"
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="mt-12 flex items-center gap-4 relative z-10">
                                    <motion.a
                                        href={project.caseStudy}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ x: 5 }}
                                        className="text-white font-bold flex items-center gap-2 group/btn cursor-pointer"
                                    >
                                        Explore Case Study
                                        <span className="text-primary group-hover/btn:translate-x-1 transition-transform">→</span>
                                    </motion.a>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Future Archive Link */}
                <div className="text-center pt-12">
                    <a href="#" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors font-mono text-sm tracking-widest uppercase">
                        <Code2 size={16} /> View Full Project Archive <Rocket size={16} />
                    </a>
                </div>
            </div>
        </section>
    );
};

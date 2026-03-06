"use client";

import React from "react";
import { motion } from "framer-motion";
import { Layers, Database, Wrench, User2 } from "lucide-react";

export const Skills = () => {
    const skillCategories = [
        {
            title: "Frontend",
            icon: <Layers size={24} />,
            skills: ["React / Next.js","Html",  "css", "JavaScript" , "TypeScript" , "Tailwind CSS", "Three.js / R3F", "GSAP / Framer Motion", "DirectX / WebGL"]
        },
        {
            title: "Backend",
            icon: <Database size={24} />,
            skills: ["Node.js / Express", "Python / FastAPI", "PostgreSQL", "Prisma / Drizzle", "GraphQL / tRPC", "Firebase / Supabase"]
        },
        {
            title: "Tools & DevOps",
            icon: <Wrench size={24} />,

            skills: ["Git / GitHub", "Docker / K8s", "AWS / GCP", "Vercel / Netlify", "Figma / Spline", "CI / CD Pipelines","Render"]
        },
        {
            title: "Human Skills",
            icon: <User2 size={24} />,
            skills: ["Problem Solving", "Architecture Design", "Team Leadership", "Technical Writing", "Creative Direction", "Rapid Prototyping", "Full-Stack Dev"]
        }
    ];

    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="skills">
            <div className="space-y-16">
                {/* Header */}
                <div className="text-center space-y-4">
                    <motion.span
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-primary font-mono text-sm uppercase tracking-[0.3em]"
                    >
                        Technical Arsenal
                    </motion.span>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-5xl font-heading font-black leading-tight"
                    >
                        Expertise & <span className="text-glow text-primary">Capabilities</span>
                    </motion.h2>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {skillCategories.map((category, catIndex) => (
                        <motion.div
                            key={category.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 + catIndex * 0.1 }}
                            className="glass p-8 rounded-3xl border border-white/5 relative group hover:border-primary/20 transition-all duration-500"
                        >
                            <div className="absolute top-0 right-0 p-4 text-primary/10 group-hover:text-primary transition-colors">
                                {category.icon}
                            </div>

                            <h3 className="text-xl font-heading font-bold mb-6 text-primary/90 group-hover:text-glow transition-all">
                                {category.title}
                            </h3>

                            <ul className="space-y-4">
                                {category.skills.map((skill, skillIndex) => (
                                    <li key={skill} className="flex items-center gap-3 text-muted-foreground group-hover:text-foreground transition-colors">
                                        <div className="w-1.5 h-1.5 rounded-full bg-primary/40 group-hover:bg-primary transition-colors shadow-[0_0_8px_rgba(0,240,255,0.4)]"></div>
                                        <span className="text-sm font-medium">{skill}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom decorative bar */}
                <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5, ease: "circOut" }}
                    className="h-[1px] w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent"
                />
            </div>
        </section>
    );
};

"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { ArrowRight, Clock, Tag, BookOpen } from "lucide-react";
import Link from "next/link";
import { blogPosts } from "@/data/blogPosts";
import { BlogPosterCanvas } from "@/components/canvas/BlogPosterCanvas";
import { BlogCardScene } from "@/components/canvas/BlogCardScene";

// ── Magnetic card wrapper ──────────────────────────────────────────────────
const MagneticCard: React.FC<{
    children: React.ReactNode;
    className?: string;
}> = ({ children, className = "" }) => {
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useTransform(y, [-60, 60], [4, -4]);
    const rotateY = useTransform(x, [-60, 60], [-4, 4]);
    const springX = useSpring(rotateX, { stiffness: 300, damping: 30 });
    const springY = useSpring(rotateY, { stiffness: 300, damping: 30 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;
        x.set(e.clientX - rect.left - rect.width / 2);
        y.set(e.clientY - rect.top - rect.height / 2);
    };
    const handleMouseLeave = () => { x.set(0); y.set(0); };

    return (
        <motion.div
            ref={ref}
            style={{ rotateX: springX, rotateY: springY, transformStyle: "preserve-3d" }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className={className}
        >
            {children}
        </motion.div>
    );
};

// ── Neon scan-line heading ─────────────────────────────────────────────────
const NeonHeading: React.FC<{ children: React.ReactNode }> = ({ children }) => (
    <div className="relative inline-block">
        {children}
        <motion.span
            className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-primary via-secondary to-primary rounded-full"
            initial={{ width: "0%" }}
            whileInView={{ width: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
        />
    </div>
);

export const Blog = () => {
    return (
        <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" id="blog">
            <div className="space-y-16">

                {/* ── Section header ── */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div className="space-y-4">
                        <motion.span
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className="inline-flex items-center gap-2 text-primary font-mono text-sm uppercase tracking-[0.3em]"
                        >
                            <span className="w-6 h-px bg-primary" />
                            Insights
                        </motion.span>

                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-4xl md:text-5xl font-heading font-black leading-tight"
                        >
                            Latest{" "}
                            <NeonHeading>
                                <span className="text-glow text-primary">Articles</span>
                            </NeonHeading>
                        </motion.h2>
                    </div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                    >
                        <Link
                            href="/blog"
                            className="group text-primary font-bold flex items-center gap-2 px-5 py-2.5 rounded-full border border-primary/30 hover:border-primary/70 hover:bg-primary/10 transition-all duration-300"
                        >
                            Explore Full Blog
                            <motion.span
                                className="inline-block"
                                animate={{ x: [0, 4, 0] }}
                                transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                            >
                                <ArrowRight size={18} />
                            </motion.span>
                        </Link>
                    </motion.div>
                </div>

                {/* ── Post grid ── */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {blogPosts.map((post, index) => (
                        <motion.div
                            key={post.slug}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}
                        >
                            <MagneticCard className="h-full">
                                <Link href={`/blog/${post.slug}`} className="group block h-full">
                                    <div className="h-full flex flex-col rounded-[2rem] overflow-hidden border border-white/5 bg-white/[0.02] backdrop-blur-sm hover:border-primary/25 hover:bg-white/[0.04] transition-all duration-500">

                                        {/* ── Card image: 3D shimmer + canvas poster stacked ── */}
                                        <div className="relative h-[220px] overflow-hidden flex-shrink-0">
                                            {/* R3F shimmer behind */}
                                            <div className="absolute inset-0">
                                                <BlogCardScene
                                                    primaryHex={post.posterPalette[0]}
                                                    secondaryHex={post.posterPalette[1]}
                                                />
                                            </div>
                                            {/* Canvas poster over */}
                                            <div className="absolute inset-0">
                                                <BlogPosterCanvas
                                                    title={post.title}
                                                    tag={post.tag}
                                                    palette={post.posterPalette}
                                                />
                                            </div>
                                            {/* Gradient overlay for text legibility */}
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                                            {/* Tag badge */}
                                            <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full glass border border-white/10 text-[10px] uppercase font-mono tracking-widest text-primary">
                                                <Tag size={10} />
                                                {post.tag}
                                            </div>

                                            {/* Read time badge */}
                                            <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full glass border border-white/10 text-[10px] uppercase font-mono tracking-widest text-muted-foreground">
                                                <BookOpen size={10} />
                                                {post.readTime}
                                            </div>
                                        </div>

                                        {/* ── Card body ── */}
                                        <div className="flex flex-col flex-1 p-6 space-y-3">
                                            <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground uppercase tracking-widest">
                                                <Clock size={12} />
                                                {post.date}
                                            </div>

                                            <h3 className="text-lg font-heading font-bold text-white group-hover:text-primary transition-colors leading-snug line-clamp-2">
                                                {post.title}
                                            </h3>

                                            <p className="text-sm text-muted-foreground leading-relaxed flex-1 line-clamp-3">
                                                {post.excerpt}
                                            </p>

                                            {/* Read more link */}
                                            <div className="pt-2 flex items-center gap-2 text-sm font-mono text-primary opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                                                Read Article
                                                <ArrowRight size={14} />
                                            </div>
                                        </div>
                                    </div>
                                </Link>
                            </MagneticCard>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
};

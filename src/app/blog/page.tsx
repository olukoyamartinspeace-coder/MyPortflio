"use client";

import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Clock, Tag, BookOpen, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { blogPosts } from "@/data/blogPosts";
import { BlogPosterCanvas } from "@/components/canvas/BlogPosterCanvas";
import { BlogScene } from "@/components/canvas/BlogScene";

const ALL_TAGS = ["All", ...Array.from(new Set(
    blogPosts.flatMap(p => p.tag.split(",").map(t => t.trim()))
))];

export default function BlogPage() {
    const [activeTag, setActiveTag] = useState("All");

    const filtered = activeTag === "All"
        ? blogPosts
        : blogPosts.filter(p =>
            p.tag.split(",").map(t => t.trim()).includes(activeTag)
        );

    return (
        <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">

            {/* ── 3D hero backdrop ── */}
            <div className="absolute inset-0 h-[560px] z-0 pointer-events-none">
                <BlogScene />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/60 to-background" />
            </div>

            <div className="relative z-10">

                {/* ── Back Navigation ── */}
                <div className="px-6 pt-8">
                    <Link
                        href="/#blog"
                        className="inline-flex items-center gap-2 text-sm font-mono text-muted-foreground hover:text-primary transition-colors group"
                    >
                        <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                        Back to Portfolio
                    </Link>
                </div>

                {/* ── Hero text ── */}
                <div className="px-6 sm:px-10 lg:px-16 pt-20 pb-16 max-w-7xl mx-auto">
                    <motion.span
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="inline-flex items-center gap-2 text-primary font-mono text-sm uppercase tracking-[0.3em] mb-4"
                    >
                        <span className="w-6 h-px bg-primary" />
                        All Articles
                    </motion.span>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="text-5xl md:text-7xl font-heading font-black leading-tight"
                    >
                        The{" "}
                        <span
                            className="text-glow text-primary"
                            style={{ textShadow: "0 0 40px rgba(0,240,255,0.6), 0 0 80px rgba(0,240,255,0.3)" }}
                        >
                            Code
                        </span>{" "}
                        &amp;{" "}
                        <span className="text-secondary"
                            style={{ textShadow: "0 0 40px rgba(255,0,255,0.5)" }}
                        >
                            Craft
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="mt-6 text-xl text-muted-foreground max-w-2xl leading-relaxed"
                    >
                        Deep dives into WebGL, blockchain security, and the craft of building extraordinary
                        web experiences. Written from the trenches.
                    </motion.p>
                </div>

                {/* ── Filter tabs ── */}
                <div className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto mb-12">
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="flex flex-wrap gap-3"
                    >
                        {ALL_TAGS.map((tag) => (
                            <button
                                key={tag}
                                onClick={() => setActiveTag(tag)}
                                className={`relative px-5 py-2 rounded-full text-sm font-mono uppercase tracking-widest transition-all duration-300 border ${activeTag === tag
                                        ? "border-primary text-primary bg-primary/10"
                                        : "border-white/10 text-muted-foreground hover:border-white/30 hover:text-white"
                                    }`}
                            >
                                {activeTag === tag && (
                                    <motion.span
                                        layoutId="activeFilter"
                                        className="absolute inset-0 rounded-full bg-primary/10 border border-primary"
                                        transition={{ type: "spring", duration: 0.4 }}
                                    />
                                )}
                                <span className="relative z-10">{tag}</span>
                            </button>
                        ))}
                    </motion.div>
                </div>

                {/* ── Articles grid ── */}
                <div className="px-6 sm:px-10 lg:px-16 max-w-7xl mx-auto pb-24">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeTag}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                        >
                            {filtered.map((post, i) => (
                                <motion.article
                                    key={post.slug}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: i * 0.1 }}
                                    className="group"
                                >
                                    <Link href={`/blog/${post.slug}`} className="block h-full">
                                        <div className="h-full flex flex-col rounded-[2rem] overflow-hidden border border-white/5 bg-white/[0.02] hover:border-primary/30 hover:bg-white/[0.04] transition-all duration-500">

                                            {/* Poster image */}
                                            <div className="relative h-[240px] overflow-hidden flex-shrink-0">
                                                <BlogPosterCanvas
                                                    title={post.title}
                                                    tag={post.tag}
                                                    palette={post.posterPalette}
                                                />
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                                                {/* Badges */}
                                                <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1 rounded-full glass border border-white/10 text-[10px] uppercase font-mono tracking-widest text-primary">
                                                    <Tag size={10} /> {post.tag}
                                                </div>
                                                <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 rounded-full glass border border-white/10 text-[10px] uppercase font-mono tracking-widest text-muted-foreground">
                                                    <BookOpen size={10} /> {post.readTime}
                                                </div>
                                            </div>

                                            {/* Body */}
                                            <div className="flex flex-col flex-1 p-6 gap-3">
                                                <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground uppercase tracking-widest">
                                                    <Clock size={12} /> {post.date}
                                                </div>
                                                <h2 className="text-xl font-heading font-bold text-white group-hover:text-primary transition-colors leading-snug">
                                                    {post.title}
                                                </h2>
                                                <p className="text-sm text-muted-foreground leading-relaxed flex-1 line-clamp-3">
                                                    {post.excerpt}
                                                </p>
                                                <div className="pt-2 flex items-center gap-2 text-sm font-mono text-primary translate-y-1 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                                                    Read Article <ArrowRight size={14} />
                                                </div>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.article>
                            ))}
                        </motion.div>
                    </AnimatePresence>

                    {filtered.length === 0 && (
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center text-muted-foreground py-24 font-mono"
                        >
                            No posts in this category yet.
                        </motion.p>
                    )}
                </div>

            </div>
        </main>
    );
}

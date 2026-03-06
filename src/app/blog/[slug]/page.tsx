"use client";

import React, { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowLeft, Clock, Tag, BookOpen, Calendar, ChevronLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getPostBySlug, BlogPost } from "@/data/blogPosts";
import { BlogPosterCanvas } from "@/components/canvas/BlogPosterCanvas";

interface Props {
    params: Promise<{ slug: string }>;
}

function hexToRgb(hex: string): [number, number, number] {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result
        ? [parseInt(result[1], 16), parseInt(result[2], 16), parseInt(result[3], 16)]
        : [0, 240, 255];
}

function ReadingProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    return (
        <motion.div
            className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary via-secondary to-primary z-[100]"
            style={{ scaleX, transformOrigin: "0%" }}
        />
    );
}

function ContentRenderer({ content }: { content: string }) {
    const lines = content.split("\n");
    
    return (
        <div className="space-y-6">
            {lines.map((line, index) => {
                if (line.startsWith("## ")) {
                    return (
                        <h2 key={index} className="text-2xl md:text-3xl font-heading font-bold text-white mt-12 mb-6">
                            {line.replace("## ", "")}
                        </h2>
                    );
                }
                if (line.startsWith("### ")) {
                    return (
                        <h3 key={index} className="text-xl md:text-2xl font-heading font-bold text-primary mt-8 mb-4">
                            {line.replace("### ", "")}
                        </h3>
                    );
                }
                if (line.startsWith("```")) {
                    return null;
                }
                if (line.startsWith("- ")) {
                    return (
                        <li key={index} className="text-muted-foreground leading-relaxed ml-4 list-disc">
                            {line.replace("- ", "")}
                        </li>
                    );
                }
                if (line.trim()) {
                    if (line.includes("`")) {
                        const parts = line.split(/(`[^`]+`)/g);
                        return (
                            <p key={index} className="text-muted-foreground leading-relaxed text-lg">
                                {parts.map((part, i) => {
                                    if (part.startsWith("`") && part.endsWith("`")) {
                                        return (
                                            <code key={i} className="bg-white/5 px-2 py-1 rounded text-primary font-mono text-sm">
                                                {part.slice(1, -1)}
                                            </code>
                                        );
                                    }
                                    return part;
                                })}
                            </p>
                        );
                    }
                    return (
                        <p key={index} className="text-muted-foreground leading-relaxed text-lg">
                            {line}
                        </p>
                    );
                }
                return null;
            })}
        </div>
    );
}

export default function BlogPostPage({ params }: Props) {
    const [post, setPost] = useState<BlogPost | null>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        params.then((resolvedParams) => {
            const foundPost = getPostBySlug(resolvedParams.slug);
            setPost(foundPost || null);
            setIsLoaded(true);
        });
    }, [params]);

    if (isLoaded && !post) {
        notFound();
    }

    if (!post) {
        return null;
    }

    const [r1, g1, b1] = hexToRgb(post.posterPalette[0]);
    const [r2, g2, b2] = hexToRgb(post.posterPalette[1]);

    const relatedPosts = blogPosts
        .filter((p) => p.tag === post.tag && p.slug !== post.slug)
        .slice(0, 2);

    return (
        <main className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
            <ReadingProgress />

            <div 
                className="relative h-[50vh] min-h-[400px] overflow-hidden"
                style={{
                    background: `linear-gradient(135deg, rgba(${r1},${g1},${b1},0.15) 0%, rgba(${r2},${g2},${b2},0.08) 50%, background 100%)`,
                }}
            >
                <div className="absolute inset-0 overflow-hidden">
                    <motion.div
                        className="absolute w-[500px] h-[500px] rounded-full blur-[120px]"
                        style={{ background: `radial-gradient(circle, rgba(${r1},${g1},${b1},0.3) 0%, transparent 70%)`, top: "10%", left: "10%" }}
                        animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
                        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                    />
                    <motion.div
                        className="absolute w-[400px] h-[400px] rounded-full blur-[100px]"
                        style={{ background: `radial-gradient(circle, rgba(${r2},${g2},${b2},0.25) 0%, transparent 70%)`, bottom: "10%", right: "10%" }}
                        animate={{ x: [0, -80, 0], y: [0, 60, 0] }}
                        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    />
                </div>

                <div className="relative z-10 h-full flex flex-col justify-end px-6 sm:px-10 lg:px-16 pb-12">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="absolute top-8 left-6 sm:left-10"
                    >
                        <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-mono text-muted-foreground hover:text-primary transition-colors group">
                            <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
                            Back to Blog
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="flex flex-wrap items-center gap-4 mb-6"
                    >
                        <span 
                            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full glass border text-xs font-mono uppercase tracking-widest"
                            style={{ borderColor: `rgba(${r1},${g1},${b1},0.4)`, color: `rgb(${r1},${g1},${b1})` }}
                        >
                            <Tag size={12} />
                            {post.tag}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground uppercase tracking-widest">
                            <BookOpen size={12} />
                            {post.readTime}
                        </span>
                        <span className="flex items-center gap-1.5 text-xs font-mono text-muted-foreground uppercase tracking-widest">
                            <Calendar size={12} />
                            {post.date}
                        </span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="text-4xl md:text-5xl lg:text-6xl font-heading font-black leading-tight max-w-4xl"
                    >
                        {post.title}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="mt-4 text-lg md:text-xl text-muted-foreground max-w-2xl"
                    >
                        {post.excerpt}
                    </motion.p>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
            </div>

            <article className="relative z-20 px-6 sm:px-10 lg:px-16 py-16 max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                    className="mb-12 rounded-2xl overflow-hidden border border-white/10"
                >
                    <BlogPosterCanvas
                        title={post.title}
                        tag={post.tag}
                        palette={post.posterPalette}
                        className="aspect-video"
                    />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                >
                    <ContentRenderer content={post.content} />
                </motion.div>

                {relatedPosts.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="mt-20 pt-12 border-t border-white/10"
                    >
                        <h3 className="text-2xl font-heading font-bold mb-8">Related Articles</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {relatedPosts.map((rp) => (
                                <Link
                                    key={rp.slug}
                                    href={`/blog/${rp.slug}`}
                                    className="group block p-6 rounded-xl border border-white/5 bg-white/[0.02] hover:border-primary/30 hover:bg-white/[0.04] transition-all duration-300"
                                >
                                    <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground uppercase tracking-widest mb-3">
                                        <Clock size={12} />
                                        {rp.date}
                                    </div>
                                    <h4 className="text-lg font-heading font-bold text-white group-hover:text-primary transition-colors">
                                        {rp.title}
                                    </h4>
                                    <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                                        {rp.excerpt}
                                    </p>
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                    className="mt-16 flex justify-center"
                >
                    <Link
                        href="/blog"
                        className="group inline-flex items-center gap-2 px-6 py-3 rounded-full border border-primary/30 hover:border-primary/70 hover:bg-primary/10 text-primary font-bold transition-all duration-300"
                    >
                        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                        Back to All Articles
                    </Link>
                </motion.div>
            </article>
        </main>
    );
}


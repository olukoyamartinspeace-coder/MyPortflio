"use client";

import React, { useState } from "react";
import { Github, Twitter, Mail, Send, CheckCircle2, AlertCircle, Linkedin, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const Contact = () => {
    const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
    const [errorMsg, setErrorMsg] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setStatus("sending");

        const form = e.currentTarget;
        const formData = new FormData(form);

        // Client-side validation check
        const email = formData.get("email") as string;
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setStatus("error");
            setErrorMsg("Please enter a valid email address.");
            return;
        }

        const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
        if (accessKey) {
            formData.append("access_key", accessKey);
        }

        formData.append("subject", "New Portfolio Contact");
        formData.append("from_name", formData.get("name") || "Portfolio Visitor");

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (data.success) {
                setStatus("success");
                form.reset();
            } else {
                setStatus("error");
                setErrorMsg(data.message || "Something went wrong. Please try again.");
            }
        } catch (err) {
            setStatus("error");
            setErrorMsg("Network error. Please check your connection.");
        }
    };

    return (
        <section className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden" id="contact">
            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] max-w-3xl bg-primary/5 blur-[150px] rounded-full pointer-events-none -z-10 animate-pulse"></div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                {/* Info Side */}
                <div className="space-y-12">
                    <div className="space-y-6">
                        <motion.span
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-primary font-mono text-sm uppercase tracking-[0.3em]"
                        >
                            Open for Transmission
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-4xl md:text-6xl font-heading font-black leading-[1.1]"
                        >
                            Let&apos;s Build <br />
                            <span className="text-glow text-primary">Something Great</span>
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="text-xl text-muted-foreground leading-relaxed max-w-md"
                        >
                            I build immersive digital experiences that live at the intersection of design and engineering. Currently available for freelance and collaborations.
                        </motion.p>
                    </div>

                    <div className="space-y-8">
                        <div className="flex items-center gap-6 group cursor-pointer" onClick={() => window.location.href = 'mailto:olukoyamartinspeace@gmail.com'}>
                            <div className="w-14 h-14 rounded-2xl glass border border-white/5 flex items-center justify-center text-primary group-hover:box-glow transition-all scale-100 group-hover:scale-110">
                                <Mail size={24} />
                            </div>
                            <div>
                                <p className="text-[10px] text-muted-foreground uppercase tracking-[0.2em] font-mono mb-1">Email Me</p>
                                <p className="text-xl font-bold group-hover:text-primary transition-colors">olukoyamartinspeace@gmail.com</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4 pt-4">
                            <SocialLink href="https://github.com/olukoyamartinspeace-coder" icon={<Github />} label="GitHub" />
                            <SocialLink href="https://linkedin.com" icon={<Linkedin />} label="LinkedIn" />
                            <SocialLink href="https://x.com/Olukoyamartin01" icon={<Twitter />} label="Twitter" />
                        </div>
                    </div>
                </div>

                {/* Form Side */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative"
                >
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-[2.5rem] blur-xl opacity-50"></div>
                    <div className="relative glass p-8 md:p-12 rounded-[2.5rem] border border-white/10 shadow-2xl">
                        <div className="flex items-center gap-3 mb-10 text-white/50 font-mono text-xs uppercase tracking-widest">
                            <MessageSquare size={16} /> Direct Message
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <InputField label="Name" name="name" placeholder="John Doe" required />
                                <InputField label="Email" name="email" type="email" placeholder="john@nebula.io" required />
                            </div>

                            <div className="space-y-2">
                                <label className="text-[10px] font-mono text-muted-foreground bg-background px-2 relative z-10 -mb-3 ml-4 inline-block uppercase tracking-[0.2em]">Message</label>
                                <textarea
                                    required
                                    name="message"
                                    rows={5}
                                    placeholder="Tell me about your project visions..."
                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all placeholder:text-white/20 resize-none text-white font-medium"
                                ></textarea>
                            </div>

                            <button
                                disabled={status === "sending" || status === "success"}
                                type="submit"
                                className="w-full relative py-5 rounded-2xl font-black overflow-hidden group transition-all"
                            >
                                <span className="absolute inset-0 bg-gradient-to-r from-primary to-secondary transition-opacity"></span>
                                <span className="absolute inset-0 border-2 border-white/20 group-hover:border-white/40 transition-all rounded-2xl"></span>
                                <span className="relative z-10 flex items-center justify-center gap-3 text-white uppercase tracking-[0.3em] font-heading font-black">
                                    {status === "sending" ? "Processing..." : status === "success" ? "Received ✓" : "Transmit"}
                                    {status === "idle" && <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />}
                                </span>
                            </button>

                            <AnimatePresence>
                                {status === "success" && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="flex items-center gap-3 text-primary justify-center text-sm font-mono mt-4"
                                    >
                                        <CheckCircle2 size={18} /> Signal locked. I&apos;ll be in touch soon.
                                    </motion.div>
                                )}
                                {status === "error" && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="flex items-center gap-3 text-secondary justify-center text-sm font-mono mt-4"
                                    >
                                        <AlertCircle size={18} /> {errorMsg}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </form>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

const InputField = ({ label, ...props }: any) => (
    <div className="space-y-2">
        <label className="text-[10px] font-mono text-muted-foreground bg-background px-2 relative z-10 -mb-3 ml-4 inline-block uppercase tracking-[0.2em]">{label}</label>
        <input
            {...props}
            className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:outline-none focus:border-primary/50 focus:bg-white/10 transition-all placeholder:text-white/20 text-white font-medium h-16"
        />
    </div>
);

const SocialLink = ({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) => (
    <a
        href={href}
        aria-label={label}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-2xl glass border border-white/5 flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/30 hover:bg-primary/5 transition-all duration-300 hover:scale-110 group"
    >
        <div className="group-hover:drop-shadow-[0_0_8px_rgba(0,240,255,0.4)] transition-all">
            {icon}
        </div>
    </a>
);

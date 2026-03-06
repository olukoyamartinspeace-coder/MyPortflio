"use client";

import Image from "next/image";
import { motion } from "framer-motion";


export const Hero = () => {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-12 px-4 sm:px-6 selection:bg-primary/30">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="mb-8 w-32 h-32 sm:w-36 sm:h-36 rounded-full glass border-2 border-primary/30 flex items-center justify-center overflow-hidden shadow-[0_0_40px_rgba(0,240,255,0.2)]"
            >
                <Image
                    src="/assets/profile.png"
                    alt="Olukoya Martins"
                    width={160}
                    height={160}
                    className="w-full h-full object-cover object-top"
                    priority
                />
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="mb-4"
            >
                <span className="text-sm font-mono uppercase tracking-[0.3em] text-primary/80">Olukoya Martins</span>
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
                className="font-heading text-5xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6 text-center leading-[1.1]"
            >
                Futuristic <br />
                <span className="text-glow text-primary">WEB Architect</span>
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                className="text-muted-foreground text-xl md:text-2xl mb-12 text-center max-w-2xl leading-relaxed"
            >
                Building immersive digital universes at the intersection of <span className="text-white font-medium">Design</span> and <span className="text-white font-medium">Performance</span>.
                Specializing in  Full-Stack Development and High-Motion UX.
            </motion.p>


            <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="relative px-8 py-4 rounded-full font-bold overflow-hidden group"
            >
                <span className="absolute inset-0 w-full h-full border border-primary/50 group-hover:border-primary rounded-full box-glow transition-all duration-300"></span>
                <span className="absolute inset-0 w-full h-full bg-primary/10 group-hover:bg-primary/20 rounded-full blur-[2px] transition-all duration-300"></span>
                <span className="relative z-10 text-primary group-hover:text-white transition-colors duration-300 text-lg uppercase tracking-wider">
                    View My Work &rarr;
                </span>
            </motion.button>

            {/* Decorative floating elements or scroll indicator can go here */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.5 }}
                transition={{ duration: 1, delay: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce"
            >
                <span className="text-xs uppercase tracking-widest mb-2 font-mono">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-primary to-transparent"></div>
            </motion.div>
        </section>
    );
};

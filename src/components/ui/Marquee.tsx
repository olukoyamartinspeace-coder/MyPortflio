import React from "react";

const techStack = [
    "Next.js", "Three.js", "GSAP", "Lenis", "Tailwind CSS", "Framer Motion", "Blender", "Figma",
    "React", "TypeScript", "WebGL", "Post-Processing"
];

export const Marquee = () => {
    return (
        <div className="flex overflow-hidden relative w-full translate-z-0 group">
            {/* Gradients to fade out edges */}
            <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-background to-transparent z-10"></div>
            <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-background to-transparent z-10"></div>

            <div className="flex animate-marquee group-hover:[animation-play-state:paused] whitespace-nowrap">
                {[...techStack, ...techStack].map((tech, i) => (
                    <span
                        key={i}
                        className="text-2xl md:text-4xl font-heading font-semibold mx-8 md:mx-12 text-foreground/40 hover:text-primary transition-colors duration-300 text-glow"
                        style={{ textShadow: "0 0 20px rgba(0, 240, 255, 0)" }}
                    >
                        {tech}
                    </span>
                ))}
            </div>
        </div>
    );
};

"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "framer-motion";

const steps = [
    { title: "1. Discover", description: "We dive deep to understand your goals, challenges, and vision." },
    { title: "2. Strategize", description: "We craft a tailored, data-driven roadmap for growth." },
    { title: "3. Create", description: "Our team brings your brand to life with bold ideas and flawless execution." },
    { title: "4. Launch", description: "We activate campaigns across every channel - seamlessly and at scale." },
    { title: "5. Optimize", description: "We analyze, iterate, and refine to maximize your results." },
];

export default function Process() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const dashOffset = useTransform(scrollYProgress, [0, 1], [540, 0]);
    const [activeIndex, setActiveIndex] = useState(0);

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        const nextIndex = Math.min(steps.length - 1, Math.floor(latest * steps.length));
        setActiveIndex(nextIndex);
    });

    return (
        <section id="steps" className="bg-background py-24 text-foreground">
            <div className="mx-auto max-w-6xl px-4 md:px-8">
                <div className="flex items-center justify-between">
                    <div className="text-4xl md:text-5xl font-black tracking-tight">Our Steps</div>
                    <div className="text-xs uppercase tracking-[0.3em] text-foreground/60">(05)</div>
                </div>

                <div ref={containerRef} className="relative mt-12 h-[520vh]">
                    <div className="sticky top-32 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
                        <div className="space-y-6">
                            {steps.map((step, index) => (
                                <motion.div
                                    key={step.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: activeIndex === index ? 1 : 0.35, y: 0 }}
                                    transition={{ duration: 0.3 }}
                                    className={`border p-6 transition ${
                                        activeIndex === index
                                            ? "border-black/30 bg-white/90"
                                            : "border-black/10 bg-white/70"
                                    }`}
                                >
                                    <h3 className="text-2xl font-semibold">{step.title}</h3>
                                    <p className="mt-3 text-sm text-foreground/70">{step.description}</p>
                                </motion.div>
                            ))}
                        </div>

                        <div className="relative hidden lg:flex items-center justify-center">
                            <div className="flex h-[360px] w-[360px] items-center justify-center border border-black/10 bg-white/70">
                                <svg viewBox="0 0 200 200" className="h-64 w-64">
                                    <circle cx="100" cy="100" r="86" stroke="#d9cdbd" strokeWidth="16" fill="none" />
                                    <motion.circle
                                        cx="100"
                                        cy="100"
                                        r="86"
                                        stroke="#c8ad73"
                                        strokeWidth="16"
                                        fill="none"
                                        strokeLinecap="round"
                                        strokeDasharray="540"
                                        style={{ strokeDashoffset: dashOffset }}
                                    />
                                </svg>
                                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-10">
                                    <div className="text-xs uppercase tracking-[0.2em] text-foreground/60">Phase</div>
                                    <div className="mt-2 text-2xl font-semibold">{steps[activeIndex].title}</div>
                                    <div className="mt-2 text-sm text-foreground/70">{steps[activeIndex].description}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

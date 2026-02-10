"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import Magnetic from "@/components/ui/Magnetic";

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"],
    });

    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

    return (
        <section ref={containerRef} className="relative z-0 h-screen min-h-[800px] flex flex-col justify-end pb-20 px-4 md:px-10 overflow-hidden -mt-24 md:-mt-28 pt-24 md:pt-28">
            {/* Background Image with Parallax & Texture */}
            <motion.div
                style={{ y, opacity }}
                className="absolute inset-0 z-0 bg-[#f6f1e9]"
            >
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=2400&auto=format&fit=crop')] bg-cover bg-center opacity-75" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/35 to-transparent" />
                <div className="absolute inset-0 bg-[linear-gradient(115deg,rgba(20,19,18,0.2),rgba(255,255,255,0))]" />
            </motion.div>

            <div className="relative z-10">
                {/* Main Heading Stagger Animation */}
                <div className="w-full mb-12 md:mb-20">
                    <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.35em] text-foreground/70">
                        <span className="border border-black/15 bg-white/70 px-3 py-1">Company Profile 2026</span>
                        <span className="border border-black/15 bg-white/70 px-3 py-1">Africa + Global</span>
                    </div>
                    <h1 className="mt-6 text-[14vw] md:text-[9vw] leading-[0.82] font-black tracking-[-0.04em] text-foreground overflow-hidden">
                        <motion.span
                            initial={{ y: "100%" }}
                            animate={{ y: 0 }}
                            transition={{ duration: 1, ease: [0.33, 1, 0.68, 1], delay: 0.2 }}
                            className="block"
                        >
                            THINK BANTU
                        </motion.span>
                    </h1>
                    <p className="mt-4 max-w-2xl text-lg md:text-xl text-foreground/80">
                        Culture. Strategy. Growth. A people centered consulting firm helping organizations
                        build scalable, compliant, and culturally intelligent operations.
                    </p>
                    <div className="mt-6 flex items-center gap-4 text-xs uppercase tracking-[0.3em] text-foreground/60">
                        <span className="h-px w-12 bg-accent" />
                        <span>People Centered Consulting</span>
                    </div>
                </div>

                {/* Hero Footer Info */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-end border-t border-black/10 pt-8">
                    <div className="flex items-center gap-4">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: "0.75rem" }}
                            transition={{ duration: 0.8, delay: 0.6 }}
                            className="h-10 bg-accent"
                        />
                    <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                        className="text-xl font-medium tracking-tight uppercase"
                    >
                        People Centered Consulting
                    </motion.p>
                </div>

                    <div className="flex flex-col gap-6 items-start md:items-end text-left md:text-right">
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 1 }}
                            className="max-w-md text-lg text-muted-foreground"
                        >
                            One Team, One Vision. <br />
                            Every Channel Driving Growth.
                        </motion.p>

                    <Magnetic>
                        <Button size="lg" className="text-base font-semibold px-8 py-6 bg-foreground text-background hover:bg-foreground/90">
                            Start a Conversation
                        </Button>
                    </Magnetic>
                </div>
            </div>
            </div>
        </section>
    );
}

"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import Magnetic from "@/components/ui/Magnetic";
import { gsap } from "gsap";

const PROJECTS = [
    {
        title: "Vercel Analytics",
        category: "Web Development",
        year: "2024",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
        color: "#E0FF3F"
    },
    {
        title: "Linear Mobile",
        category: "App Design",
        year: "2023",
        image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2340&auto=format&fit=crop",
        color: "#FF5733"
    },
    {
        title: "Raycast Extension",
        category: "Product Design",
        year: "2024",
        image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?q=80&w=2340&auto=format&fit=crop",
        color: "#33FF57"
    },
    {
        title: "Acme Rebranding",
        category: "Brand Identity",
        year: "2023",
        image: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2400&auto=format&fit=crop",
        color: "#3357FF"
    },
];

export default function FeaturedWorks() {
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
    const cursorRef = useRef<HTMLDivElement>(null);
    const cursorLabelRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            const { clientX, clientY } = e;
            gsap.to(cursorRef.current, {
                x: clientX,
                y: clientY,
                duration: 0.5,
                ease: "power3.out",
            });
            gsap.to(cursorLabelRef.current, {
                x: clientX,
                y: clientY,
                duration: 0.45,
                ease: "power3.out",
            });
        };

        window.addEventListener("mousemove", moveCursor);
        return () => window.removeEventListener("mousemove", moveCursor);
    }, []);

    return (
        <>
            <section id="works" className="py-20 md:py-40 px-4 md:px-8 bg-background relative z-10">
                <div className="container mx-auto">
                    <div className="flex justify-between items-end mb-20">
                        <h2 className="text-4xl md:text-7xl font-black tracking-[-0.04em]">
                            Selected Works
                        </h2>
                        <div className="hidden md:block">
                            <Magnetic>
                                <Link
                                    href="/works"
                                    className="flex items-center gap-2 border-b border-black text-xs uppercase tracking-[0.3em] pb-2 hover:opacity-50 transition-opacity"
                                >
                                    View All Projects <ArrowUpRight className="w-5 h-5" />
                                </Link>
                            </Magnetic>
                        </div>
                    </div>

                    <div className="flex flex-col">
                        {PROJECTS.map((project, i) => (
                            <div
                                key={i}
                                className="group relative border-t border-black/10 dark:border-white/10 py-12 md:py-20 cursor-pointer overflow-hidden transition-all hover:opacity-50"
                                onMouseEnter={() => setHoveredIndex(i)}
                                onMouseLeave={() => setHoveredIndex(null)}
                            >
                                <div className="flex flex-col md:flex-row justify-between items-start md:items-center relative z-10 transition-transform duration-500 group-hover:translate-x-4">
                                    <div className="mb-4 md:mb-0 pointer-events-none">
                                        <h3 className="text-3xl md:text-6xl font-black mb-2">{project.title}</h3>
                                        <p className="text-foreground/70 text-xl">{project.category}</p>
                                    </div>
                                    <div className="flex items-center gap-8 md:gap-20 pointer-events-none">
                                        <span className="text-lg opacity-50">{project.year}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Floating Image Follower */}
            <motion.div
                ref={cursorRef}
                variants={{
                    initial: { scale: 0, opacity: 0 },
                    open: { scale: 1, opacity: 1 },
                    closed: { scale: 0, opacity: 0 },
                }}
                animate={hoveredIndex !== null ? "open" : "closed"}
                transition={{ duration: 0.4, ease: [0.32, 0, 0.67, 0] }}
                className="fixed top-0 left-0 w-[400px] h-[300px] pointer-events-none z-20 overflow-hidden rounded-lg md:block hidden"
                style={{ transform: "translate(-50%, -50%)" }}
            >
                <div
                    className="w-full h-full relative"
                >
                    {PROJECTS.map((project, i) => (
                        <div
                            key={i}
                            className={`absolute inset-0 transition-opacity duration-300 ${hoveredIndex === i ? 'opacity-100' : 'opacity-0'}`}
                        >
                            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-black/20" />
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* Floating View Label */}
            <motion.div
                ref={cursorLabelRef}
                variants={{
                    initial: { scale: 0, opacity: 0 },
                    open: { scale: 1, opacity: 1 },
                    closed: { scale: 0, opacity: 0 },
                }}
                animate={hoveredIndex !== null ? "open" : "closed"}
                className="fixed top-0 left-0 pointer-events-none z-30 md:flex hidden items-center justify-center bg-accent text-foreground w-20 h-20 font-black tracking-[0.2em] text-xs border border-black/20"
                style={{ transform: "translate(-50%, -50%)" }}
            >
                VIEW
            </motion.div>
        </>
    );
}

"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import Magnetic from "@/components/ui/Magnetic";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { cn } from "@/lib/utils";

export default function Header() {
    const [hidden, setHidden] = useState(false);
    const { scrollY } = useScroll();

    useMotionValueEvent(scrollY, "change", (latest) => {
        const previous = scrollY.getPrevious() || 0;
        if (latest > previous && latest > 150) {
            setHidden(true);
        } else {
            setHidden(false);
        }
    });

    return (
        <motion.header
            variants={{
                visible: { y: 0 },
                hidden: { y: "-100%" },
            }}
            animate={hidden ? "hidden" : "visible"}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="fixed top-0 left-0 w-full z-50 py-4 px-4 md:px-8"
        >
            <div className="max-w-7xl mx-auto flex justify-between items-center bg-white/70 backdrop-blur-md border border-black/10 px-6 py-4 shadow-lg">
                <Link href="/" className="text-2xl font-black tracking-[-0.04em] text-foreground z-10">
                    <Magnetic>
                        <span>THINK BANTU</span>
                    </Magnetic>
                </Link>

                <nav className="hidden md:flex gap-2">
                    {["Overview", "Services", "Values", "Clients", "Contact"].map((item) => (
                        <Magnetic key={item}>
                            <Link
                                href={`#${item.toLowerCase()}`}
                                className="px-4 py-2 text-[11px] uppercase tracking-[0.25em] text-foreground/70 hover:text-foreground transition-colors relative group"
                            >
                                {item}
                                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-6 h-px bg-accent opacity-0 group-hover:opacity-100 transition-opacity" />
                            </Link>
                        </Magnetic>
                    ))}
                </nav>

                <Magnetic>
                    <Button variant="outline" className="hidden md:inline-flex bg-transparent border-black/30 text-foreground hover:bg-foreground hover:text-background transition-colors uppercase tracking-[0.25em] text-[11px] px-4">
                        Get Started
                    </Button>
                </Magnetic>
            </div>
        </motion.header>
    );
}

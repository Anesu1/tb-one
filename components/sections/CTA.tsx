"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function CTA() {
    return (
        <section className="py-20 md:py-40 px-4 md:px-8 bg-[#141312] text-[#f6f1e9] flex flex-col items-center justify-center text-center">
            <div className="container mx-auto">
                <h2 className="text-[10vw] leading-[0.9] font-black tracking-[-0.04em] mb-8 max-w-5xl mx-auto">
                    Let's discuss your next project
                </h2>
                <p className="text-xl md:text-3xl font-medium mb-12 max-w-2xl mx-auto text-white/70">
                    From insight to final result, we guide you every step of the way.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 w-full max-w-md mx-auto">
                    <input
                        type="email"
                        placeholder="Enter your email"
                        className="flex-1 border border-white/20 bg-white/10 px-6 py-4 text-base text-white placeholder:text-white/50 outline-none focus:border-white transition-colors"
                    />
                    <Button size="lg" className="text-lg px-8 py-8 bg-accent text-foreground hover:bg-accent/90 transition-all">
                        Subscribe
                    </Button>
                </div>
            </div>
        </section>
    );
}

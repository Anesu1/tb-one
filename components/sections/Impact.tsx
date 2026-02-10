"use client";

import { motion } from "framer-motion";

export default function Impact() {
    return (
        <section className="bg-background py-24">
            <div className="mx-auto max-w-6xl px-4 md:px-8">
                <div className="grid gap-10 lg:grid-cols-[1.05fr_1.1fr] lg:items-center">
                    <div className="grid gap-6 sm:grid-cols-2">
                        <div className="relative overflow-hidden border border-black/10">
                            <img
                                src="https://cdn.prod.website-files.com/68b43184576293e25d6f4d51/68b570e8d464d3fc086e0f41_33a1b19c99ba91576c8d4a69d709bdcb_marketing-img-02.webp"
                                alt="Strategy is how you win"
                                className="h-72 w-full object-cover"
                            />
                            <div className="absolute bottom-4 left-4 right-4 bg-white/80 px-4 py-3 text-sm font-medium">
                                Strategy is how you win
                            </div>
                        </div>
                        <div className="relative overflow-hidden border border-black/10">
                            <img
                                src="https://cdn.prod.website-files.com/68b43184576293e25d6f4d51/68b570e8826e00257f0bb320_319e18d7ddb3c06902df5e6628176564_marketing-img-01.webp"
                                alt="Results are what matter"
                                className="h-72 w-full object-cover"
                            />
                            <div className="absolute bottom-4 left-4 right-4 bg-white/80 px-4 py-3 text-sm font-medium">
                                Results are what matter
                            </div>
                        </div>
                    </div>

                    <div className="space-y-10">
                        <div className="space-y-4">
                            <motion.h3
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6 }}
                                className="text-3xl font-black tracking-tight md:text-4xl"
                            >
                                Driving Growth Through Unified Marketing
                            </motion.h3>
                            <p className="text-sm text-foreground/70">
                                At Axionics, we combine data-driven strategy with creative execution to launch brands and
                                campaigns that make an impact.
                            </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="border border-black/10 bg-white/70 p-5">
                                <div className="text-4xl font-black">24+</div>
                                <div className="mt-2 text-sm text-foreground/70">Brands scaled</div>
                            </div>
                            <div className="border border-black/10 bg-white/70 p-5">
                                <div className="text-4xl font-black">50+</div>
                                <div className="mt-2 text-sm text-foreground/70">Campaigns Launched</div>
                            </div>
                            <div className="border border-black/10 bg-white/70 p-5">
                                <div className="text-xs uppercase tracking-[0.3em] text-foreground/60">Philosophy</div>
                                <div className="mt-3 text-sm">
                                    We believe in marketing that's both beautiful and effective
                                </div>
                            </div>
                            <div className="border border-black/10 bg-white/70 p-5">
                                <div className="text-xs uppercase tracking-[0.3em] text-foreground/60">Approach</div>
                                <div className="mt-3 text-sm">
                                    We partner closely with you to design, execute, optimize
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

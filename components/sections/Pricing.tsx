"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

export default function Pricing() {
    return (
        <section id="pricing" className="bg-background py-24">
            <div className="mx-auto max-w-6xl px-4 md:px-8">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
                        <img
                            src="https://cdn.prod.website-files.com/68b43184576293e25d6f4d51/68b548256ac21db37b38fee7_agency-icon.svg"
                            alt=""
                            className="h-4 w-4"
                        />
                        <span>Pricing</span>
                    </div>
                    <h3 className="max-w-2xl text-4xl font-black tracking-tight md:text-5xl">
                        Flexible Plans, Built for Growth
                    </h3>
                </div>

                <div className="mt-12 grid gap-6 lg:grid-cols-2">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="border border-black/10 bg-white/80 p-8"
                    >
                        <div className="space-y-2">
                            <div className="text-lg font-semibold">Full-Stack Monthly</div>
                            <p className="text-sm text-muted-foreground">
                                Ideal for brands seeking all-in-one marketing partnership.
                            </p>
                        </div>
                        <div className="mt-8 flex items-end gap-2 text-4xl font-black">
                            $4,200 <span className="text-sm text-muted-foreground">/ month</span>
                        </div>
                        <div className="mt-6 space-y-2 text-sm text-muted-foreground">
                            {[
                                "End-to-end management",
                                "Dedicated growth team",
                                "Multi-channel execution",
                                "Weekly performance reports",
                                "Unlimited strategy calls",
                                "Flat-rate pricing"
                            ].map((item, i) => (
                                <motion.div
                                    key={item}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 + i * 0.1 }}
                                >
                                    {item}
                                </motion.div>
                            ))}
                        </div>
                        <Button className="mt-8 w-full text-sm font-semibold bg-foreground text-background hover:bg-foreground/90">
                            Get My Free Growth Plan
                        </Button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="border border-black/10 bg-white/80 p-8"
                    >
                        <div className="space-y-2">
                            <div className="text-lg font-semibold">Project-Based</div>
                            <p className="text-sm text-muted-foreground">
                                Perfect for launches, audits, or focused strategic sprints.
                            </p>
                        </div>
                        <div className="mt-8 flex items-end gap-2 text-4xl font-black">
                            From $5,000 <span className="text-sm text-muted-foreground">/ project</span>
                        </div>
                        <div className="mt-6 space-y-2 text-sm text-muted-foreground">
                            {[
                                "Tailored project scope",
                                "Dedicated project manager",
                                "Flexible timelines",
                                "Two major revisions",
                                "Final performance report",
                                "Scalable pricing"
                            ].map((item, i) => (
                                <motion.div
                                    key={item}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 + i * 0.1 }}
                                >
                                    {item}
                                </motion.div>
                            ))}
                        </div>
                        <Button
                            variant="outline"
                            className="mt-8 w-full border-black/30 bg-transparent text-sm font-semibold text-foreground hover:bg-foreground hover:text-background"
                        >
                            Get My Free Growth Plan
                        </Button>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

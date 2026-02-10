"use client";

import { motion } from "framer-motion";

const stats = [
    { value: "24+", label: "Brands Transformed" },
    { value: "98%", label: "Client Retention Rate" },
    { value: "300+", label: "Campaigns Launched" },
    { value: "$25M+", label: "Revenue Generated" },
];

export default function Why() {
    return (
        <section className="bg-background py-24">
            <div className="mx-auto max-w-6xl px-4 md:px-8">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-foreground/60">
                        <img
                            src="https://cdn.prod.website-files.com/68b43184576293e25d6f4d51/68b548256ac21db37b38fee7_agency-icon.svg"
                            alt=""
                            className="h-4 w-4"
                        />
                        <span>Why Choose Us</span>
                    </div>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="max-w-xl text-4xl font-black tracking-tight md:text-5xl"
                    >
                        Results That Speak for Themselves
                    </motion.h3>
                </div>

                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat, index) => (
                        <div key={stat.label} className="group h-80 perspective-1000">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.05 }}
                                className="relative h-full w-full transition-transform duration-700 transform-style-3d group-hover:rotate-x-180"
                            >
                                {/* Front */}
                                <div className="absolute inset-0 backface-hidden border border-black/10 bg-white/80 p-8 flex flex-col justify-between">
                                    <div className="text-6xl font-black tracking-[-0.03em]">{stat.value}</div>
                                    <div className="h-full w-full bg-[url('https://www.transparenttextures.com/patterns/diagonal-stripes.png')] opacity-10 absolute inset-0 pointer-events-none" />
                                </div>

                                {/* Back */}
                                <div className="absolute inset-0 backface-hidden rotate-x-180 bg-[#141312] p-8 flex flex-col justify-end text-[#f6f1e9]">
                                    <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(200,173,115,0.2)_0%,rgba(200,173,115,0.2)_40%,transparent_40%,transparent_100%)]" />
                                    <div className="relative text-xl font-medium">
                                        {stat.label}
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

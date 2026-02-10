"use client";

import { motion } from "framer-motion";

const segments = [
    {
        title: "Growth stage companies",
        copy: "Building scalable infrastructure, people systems, and compliant operations.",
    },
    {
        title: "Mid to large enterprises",
        copy: "Driving strategic transformation, operational optimization, and performance improvement.",
    },
    {
        title: "Global organizations",
        copy: "Supporting culturally sensitive and compliant operations across African and international markets.",
    },
];

const differentiators = [
    "Deep understanding of people, culture, and systems",
    "Practical execution focused consulting",
    "Culturally intelligent solutions for African and global contexts",
    "Clear focus on measurable business outcomes",
    "Long term partnership mindset",
];

export default function WhoWeServe() {
    return (
        <section id="clients" className="py-20 md:py-28 px-4 md:px-8 bg-white/60">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10">
                <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-foreground/60">Who We Serve</p>
                    <h2 className="mt-3 text-3xl md:text-4xl font-black tracking-tight">
                        High value integrated solutions for sustainable growth.
                    </h2>
                    <div className="mt-6 space-y-4">
                        {segments.map((segment, index) => (
                            <motion.div
                                key={segment.title}
                                initial={{ opacity: 0, y: 14 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.4, delay: index * 0.1 }}
                                className="border border-black/10 bg-white/80 p-6"
                            >
                                <h3 className="text-base font-semibold">{segment.title}</h3>
                                <p className="mt-2 text-sm text-foreground/80">{segment.copy}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="space-y-4">
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4 }}
                        className="border border-black/10 bg-white/80 p-6"
                    >
                        <p className="text-xs uppercase tracking-[0.3em] text-foreground/60">Engagement Model</p>
                        <p className="mt-4 text-base text-foreground/80">
                            Clients engage with us through retained advisory partnerships, project based consulting
                            engagements, and value based fees aligned to defined success metrics. This model allows us
                            to adapt to client needs while maintaining focus on results, accountability, and impact.
                        </p>
                        <div className="mt-6">
                            <p className="text-xs uppercase tracking-[0.3em] text-foreground/60">Why Think Bantu</p>
                            <ul className="mt-4 space-y-2 text-sm text-foreground/80">
                                {differentiators.map((item) => (
                                    <li key={item}>{item}</li>
                                ))}
                            </ul>
                        </div>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 14 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: 0.1 }}
                        className="border border-black/10 bg-white/80 p-4"
                    >
                        <div className="aspect-[4/3] bg-[url('https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center" />
                        <div className="mt-3 text-xs uppercase tracking-[0.3em] text-foreground/60">
                            Partnerships
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

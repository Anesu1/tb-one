"use client";

import { motion } from "framer-motion";

export default function CompanyOverview() {
    return (
        <section id="overview" className="py-20 md:py-28 px-4 md:px-8 bg-background">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col gap-6"
                >
                    <p className="text-xs uppercase tracking-[0.3em] text-foreground/60">
                        Think Bantu Company Profile 2026
                    </p>
                    <h2 className="text-4xl md:text-5xl font-black tracking-tight">
                        Culture. Strategy. Growth.
                    </h2>
                    <p className="max-w-3xl text-lg text-foreground/80">
                        Think Bantu is a people centered consulting firm helping organizations build scalable,
                        compliant, and culturally intelligent operations. We work at the intersection of culture,
                        strategy, and technology, enabling businesses to grow sustainably while delivering
                        measurable impact.
                    </p>
                    <p className="max-w-3xl text-lg text-foreground/80">
                        We partner with growth stage companies, mid to large enterprises, and global organizations
                        operating in or with Africa, providing advisory and operational solutions that support
                        long term success.
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="border border-black/10 bg-white/80 p-4"
                >
                    <div className="aspect-[4/5] bg-[url('https://images.unsplash.com/photo-1501554728187-ce583db33af7?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center" />
                    <div className="mt-4 flex items-center justify-between text-xs uppercase tracking-[0.3em] text-foreground/60">
                        <span>People First</span>
                        <span>Since 2026</span>
                    </div>
                </motion.div>
            </div>

            <div className="max-w-6xl mx-auto mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                    {
                        title: "Culture",
                        copy:
                            "People are the foundation of every successful organization. We design and activate cultures that enable performance, accountability, and innovation.",
                    },
                    {
                        title: "Strategy",
                        copy:
                            "We translate insight into action through clear strategies, efficient processes, and fit for purpose systems that align people, operations, and business goals.",
                    },
                    {
                        title: "Growth",
                        copy:
                            "Growth is the result, not the assumption. Our solutions drive measurable outcomes in efficiency, compliance, scalability, and market expansion.",
                    },
                ].map((item, index) => (
                    <motion.div
                        key={item.title}
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="border border-black/10 bg-white/70 p-6"
                    >
                        <div className="text-sm uppercase tracking-[0.2em] text-foreground/60">
                            {item.title}
                        </div>
                        <p className="mt-4 text-base text-foreground/80">{item.copy}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}

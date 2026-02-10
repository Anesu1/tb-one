"use client";

import { motion } from "framer-motion";

const pillars = [
    {
        title: "Strategy and Advisory",
        items: [
            "Strategic planning",
            "Business process optimization",
            "Management consulting",
            "Financial modeling and advisory",
        ],
    },
    {
        title: "People and Operations",
        items: [
            "HR advisory and talent strategy",
            "Payroll management and compliance",
            "Performance management systems",
            "People and culture development",
        ],
    },
    {
        title: "Finance and Digital Enablement",
        items: [
            "Accounting and financial reporting",
            "Tax planning and regulatory compliance",
            "Technology strategy and systems integration",
            "SaaS implementation and digital transformation",
        ],
    },
];

export default function ServicePortfolio() {
    return (
        <section id="services" className="py-20 md:py-28 px-4 md:px-8 bg-background">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col gap-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-foreground/60">Service Portfolio</p>
                    <h2 className="text-3xl md:text-4xl font-black tracking-tight">
                        Integrated consulting and operational solutions across three core pillars.
                    </h2>
                    <p className="max-w-3xl text-lg text-foreground/80">
                        Our services are designed to work together, supporting organizations from strategy through
                        execution.
                    </p>
                </div>

                <div className="mt-10 grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-6">
                    <div className="grid grid-cols-1 lg:grid-cols-1 gap-4">
                        {pillars.map((pillar, index) => (
                            <motion.div
                                key={pillar.title}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="border border-black/10 bg-white/70 p-6"
                            >
                                <h3 className="text-lg font-semibold">{pillar.title}</h3>
                                <ul className="mt-4 space-y-2 text-sm text-foreground/80">
                                    {pillar.items.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}
                    </div>
                    <motion.div
                        initial={{ opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="border border-black/10 bg-white/80 p-4"
                    >
                        <div className="aspect-[4/5] bg-[url('https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center" />
                        <div className="mt-4 text-xs uppercase tracking-[0.3em] text-foreground/60">
                            Strategy + Execution
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

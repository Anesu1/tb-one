"use client";

import { motion } from "framer-motion";

const logos = [
    "https://cdn.prod.website-files.com/68b43184576293e25d6f4d51/68b55ee7b16f430e5db5ebd6_partners-logo-05.svg",
    "https://cdn.prod.website-files.com/68b43184576293e25d6f4d51/68b55eed247c2010a808a060_partners-logo-02.svg",
    "https://cdn.prod.website-files.com/68b43184576293e25d6f4d51/68b55ee75dcbd53b9946d021_partners-logo-03.svg",
    "https://cdn.prod.website-files.com/68b43184576293e25d6f4d51/68b55ee7e2ebd20e1df89626_partners-logo-04.svg",
];

export default function Clients() {
    return (
        <section id="clients" className="bg-background py-24">
            <div className="mx-auto max-w-6xl px-4 md:px-8">
                <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl font-black tracking-tight md:text-5xl"
                    >
                        Our Clients
                    </motion.h2>
                    <p className="text-sm text-foreground/70">
                        Collaborate with the world's top platforms and partners to deliver results that set new standards
                    </p>
                </div>

                <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
                    {[...logos, ...logos].slice(0, 8).map((logo, index) => (
                        <motion.div
                            key={`client-${index}`}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            className="flex h-32 items-center justify-center border border-black/10 bg-white/80 hover:border-black/30 transition-colors"
                        >
                            <img src={logo} alt="Company Logo" className="h-8 w-auto opacity-80" />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}

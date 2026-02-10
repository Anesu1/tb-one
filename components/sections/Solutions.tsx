"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const services = [
    {
        title: "I. Branding & Creative Direction",
        description:
            "We shape your brand identity with bold creativity and clear vision, ensuring consistency, recognition, and a lasting emotional connection with your target audience.",
        list: ["Brand identity", "Visual storytelling", "Messaging & tone", "Logo design", "Creative campaigns"],
        image: "https://cdn.prod.website-files.com/68b43184576293e25d6f4d51/68e660f8ba50416df43c2b73_service-img-01.jpg",
    },
    {
        title: "II. Market Research & Strategy",
        description:
            "We create dynamic strategies fueled by deep insights and analytics. Instead of merely mapping out plans, we develop clear, actionable roadmaps that advance your brand or business to the forefront:",
        list: [
            "Pricing Strategy",
            "Product Ideation",
            "Customer Journey Mapping",
            "Pre- and Post-Launch Strategy",
            "Business Recommendations",
        ],
        image: "https://cdn.prod.website-files.com/68b43184576293e25d6f4d51/68e660f8d09e67c2174a0728_service-img-02.jpg",
    },
    {
        title: "III. Content Marketing & Production",
        description:
            "We craft engaging, tailored content that converts attention into action and positions your brand as the obvious choice.",
        list: ["Campaign production", "Brand films", "Photography", "Social content", "Motion design"],
        image: "https://cdn.prod.website-files.com/68b43184576293e25d6f4d51/68e660f835cd2a2c9247ad35_service-img-03.jpg",
    },
];

export default function Solutions() {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section id="services" className="bg-background py-24">
            <div className="mx-auto max-w-6xl px-4 md:px-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-5xl font-black tracking-tight md:text-6xl">Solutions</h2>
                    <div className="text-xs uppercase tracking-[0.3em] text-foreground/60">(07)</div>
                </div>

                <div className="mt-12 space-y-6">
                    {services.map((service, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div key={service.title} className="border border-black/10 bg-white/80 p-6">
                                <button
                                    onClick={() => setOpenIndex(index)}
                                    className="flex w-full items-center justify-between text-left"
                                >
                                    <div className="text-2xl font-semibold tracking-tight">{service.title}</div>
                                    <div className="flex h-10 w-10 items-center justify-center border border-black/20">
                                        <span className={`h-0.5 w-4 bg-foreground transition-transform ${isOpen ? "rotate-0" : "rotate-90"}`} />
                                    </div>
                                </button>

                                <AnimatePresence>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="mt-6 grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
                                                <div>
                                                    <p className="text-sm text-foreground/70">{service.description}</p>
                                                    <ul className="mt-4 grid list-disc gap-2 pl-4 text-sm text-foreground">
                                                        {service.list.map((item) => (
                                                            <li key={item}>{item}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                                <div className="overflow-hidden border border-black/10">
                                                    <img src={service.image} alt={service.title} className="h-64 w-full object-cover" />
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}

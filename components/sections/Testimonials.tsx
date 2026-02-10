"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const testimonials = [
    {
        name: "Harrison Lee",
        role: "Creative Director",
        quote:
            "Everything about this trip was perfect. The planning, the price, and the personalized touch made the trip truly special. I can't wait for my next journey!",
        image: "https://cdn.prod.website-files.com/68b43184576293e25d6f4d51/68bcfabe8be891de12127027_9a51cdf1d61738838d8be71f3c734be1_testimonial-image.webp",
    },
    {
        name: "Elliot James",
        role: "Founder, Veluskin",
        quote:
            "Their team feels like an extension of ours. The campaigns launched with precision and kept scaling month after month.",
        image: "https://cdn.prod.website-files.com/68b43184576293e25d6f4d51/68bd01c61eac963d7fbf611e_6562c0fe6ccae5ed624acbb995e3aed4_testimonial-image-2.webp",
    },
    {
        name: "Ravi Desai",
        role: "Marketing Lead, Naturaura",
        quote:
            "We saw immediate lift after the first sprint. Their process is tight, their taste is impeccable.",
        image: "https://cdn.prod.website-files.com/68b43184576293e25d6f4d51/68bd01c63509cbbfa5fa1612_60cadf4711146dda3002d252438c559e_testimonial-image-3.jpg",
    },
    {
        name: "Mason Hill",
        role: "Product Director, Bloomora",
        quote:
            "The creative direction exceeded expectations while maintaining performance goals. Strongest partner we've had.",
        image: "https://cdn.prod.website-files.com/68b43184576293e25d6f4d51/68bd01c61ad3961cee3715ff_666c2f9bf8e9facc4d4bfbab1d3b8301_testimonial-image-4.webp",
    },
];

export default function Testimonials() {
    const [active, setActive] = useState(0);

    return (
        <section id="testimonials" className="bg-background py-24">
            <div className="mx-auto max-w-6xl px-4 md:px-8">
                <div className="flex items-center justify-between">
                    <h2 className="text-5xl font-black tracking-tight md:text-6xl">Testimonials</h2>
                    <div className="text-xs uppercase tracking-[0.3em] text-foreground/60">(07)</div>
                </div>

                <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
                    <div className="border border-black/10 bg-white/80 p-8">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={testimonials[active].name}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                transition={{ duration: 0.35 }}
                            >
                                <p className="text-xl leading-relaxed text-foreground">&quot;{testimonials[active].quote}&quot;</p>
                                <div className="mt-6 text-sm font-semibold">{testimonials[active].name}</div>
                                <div className="text-sm text-foreground/70">{testimonials[active].role}</div>
                            </motion.div>
                        </AnimatePresence>
                    </div>

                    <div className="space-y-4">
                        <div className="overflow-hidden border border-black/10">
                            <img
                                src={testimonials[active].image}
                                alt={testimonials[active].name}
                                className="h-80 w-full object-cover"
                            />
                        </div>
                        <div className="flex items-center gap-3">
                            {testimonials.map((testimonial, index) => (
                                <button
                                    key={testimonial.name}
                                    onClick={() => setActive(index)}
                                    className={`h-12 w-12 overflow-hidden border ${
                                        active === index ? "border-black" : "border-black/20"
                                    }`}
                                >
                                    <img src={testimonial.image} alt={testimonial.name} className="h-full w-full object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

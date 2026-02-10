"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const faqs = [
    {
        question: "What distinguishes us from other agencies?",
        answer:
            "After working with top global agencies and running our own studios, we've identified the unnecessary steps that inflate costs and delay projects. Our subscriptions and pre-packaged services simplify creative solutions, focusing on what matters most for delivering exceptional results. By eliminating excess, we offer growing businesses access to premium creative services. We're committed to innovation and excellence, which sets us apart.",
    },
    {
        question: "Why not hire an in-house designer or freelancer?",
        answer:
            "Hiring an in-house designer can be expensive when you factor in salaries, benefits, and training costs. Freelancers, while flexible, often juggle multiple clients, which can lead to delays and inconsistent quality. With us, you get the best of both worlds - a reliable partner who offers agency-level expertise, fast turnaround, and consistent quality without the overhead of full-time staff or the unpredictability of freelancers.",
    },
    {
        question: "How fast will I receive my work?",
        answer:
            "Speed is a core part of our process. Most requests are delivered within 24-48 hours, depending on complexity. We streamline communication and eliminate bottlenecks, ensuring you get high-quality work without the usual back-and-forth delays. Urgent projects can be prioritized to meet tighter deadlines when needed.",
    },
    {
        question: "What's your refund policy?",
        answer:
            "We believe in fairness and transparency. If you're not satisfied with our services, we offer a risk-free guarantee. For subscription-based services, you can cancel anytime, and unused portions are refunded accordingly. For one-off projects, we provide revisions to ensure you're happy with the final result. Your satisfaction is always our top priority.",
    },
    {
        question: "What if I have a single project?",
        answer:
            "No problem! While many clients use our subscription services, we also support single projects. Whether you need a website, brand design, or a one-off campaign, we'll scope the project, give you a clear timeline and cost, and deliver with the same attention to detail as our long-term clients. Flexibility is built into our model so you can work with us on your terms.",
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(0);

    return (
        <section id="faq" className="bg-background py-24">
            <div className="mx-auto max-w-4xl px-4 md:px-8">
                <div className="flex flex-col items-center gap-6 text-center">
                    <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-foreground/60">
                        <img
                            src="https://cdn.prod.website-files.com/68b43184576293e25d6f4d51/68b548256ac21db37b38fee7_agency-icon.svg"
                            alt=""
                            className="h-4 w-4"
                        />
                        <span>Frequently Asked Question</span>
                    </div>
                    <h2 className="text-4xl font-black tracking-tight md:text-5xl">
                        Have some questions we got the answers
                    </h2>
                </div>

                <div className="mt-12 space-y-4">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div key={faq.question} className="border border-black/10 bg-white/80 p-5">
                                <button
                                    className="flex w-full items-center justify-between text-left text-lg font-medium"
                                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                                >
                                    <span>{faq.question}</span>
                                    <span className="flex h-8 w-8 items-center justify-center border border-black/20">
                                        <span className={`h-0.5 w-4 bg-foreground transition-transform ${isOpen ? "rotate-0" : "rotate-90"}`} />
                                    </span>
                                </button>
                                <AnimatePresence>
                                    {isOpen && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: "auto", opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.25 }}
                                            className="overflow-hidden"
                                        >
                                            <p className="mt-4 text-sm text-foreground/70">{faq.answer}</p>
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

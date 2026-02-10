"use client";

import { motion } from "framer-motion";

export default function ContactProfile() {
    return (
        <section id="contact" className="py-20 md:py-28 px-4 md:px-8 bg-background">
            <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="max-w-5xl mx-auto border border-black/10 bg-white/80 p-8 md:p-12"
            >
                <p className="text-xs uppercase tracking-[0.3em] text-foreground/60">Contact Us</p>
                <h2 className="mt-4 text-3xl md:text-4xl font-black tracking-tight">
                    Ready to turn culture into a strategic growth engine.
                </h2>
                <p className="mt-4 text-lg text-foreground/80">
                    Partner with Think Bantu to build people centered systems that scale. Let&apos;s start with a
                    conversation.
                </p>
                <div className="mt-8 grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-6">
                    <div className="border border-black/10 bg-white/90 p-6">
                        <div className="text-xs uppercase tracking-[0.3em] text-foreground/60">Contact</div>
                        <p className="mt-3 text-base font-semibold">Sarah Andirade</p>
                        <p className="mt-1 text-sm text-foreground/70">Managing Consultant</p>
                        <p className="mt-4 text-sm text-foreground/80">Phone: +263 713 875 737</p>
                    </div>
                    <div className="border border-black/10 bg-white/90 p-6">
                        <div className="text-xs uppercase tracking-[0.3em] text-foreground/60">What To Expect</div>
                        <ul className="mt-4 space-y-2 text-sm text-foreground/80">
                            <li>Discovery call to clarify goals and context</li>
                            <li>Scope alignment with measurable outcomes</li>
                            <li>Engagement model tailored to your needs</li>
                        </ul>
                    </div>
                </div>
                <div className="mt-8 border border-black/10 bg-white/90 p-4">
                    <div className="aspect-[5/2] bg-[url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?q=80&w=2200&auto=format&fit=crop')] bg-cover bg-center" />
                </div>
            </motion.div>
        </section>
    );
}

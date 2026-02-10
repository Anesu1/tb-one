const values = [
    "Integrity - building trust through transparency, accountability, and ethical practice.",
    "Excellence - upholding world class standards in every engagement.",
    "Collaboration - partnering across teams, borders, and cultures to achieve shared success.",
    "Innovation - blending creativity and technology to solve complex business challenges.",
    "People Driven Insight - placing human and cultural understanding at the center of strategy.",
    "Impact - focusing on outcomes that create real long term value for businesses and communities.",
];

export default function MissionVisionValues() {
    return (
        <section id="values" className="py-20 md:py-28 px-4 md:px-8 bg-white/60">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-10">
                <div className="space-y-6">
                    <p className="text-xs uppercase tracking-[0.3em] text-foreground/60">
                        Mission, Vision, Values
                    </p>
                    <div className="border border-black/10 bg-white/80 p-6">
                        <h3 className="text-sm uppercase tracking-[0.2em] text-foreground/60">Mission</h3>
                        <p className="mt-3 text-lg text-foreground/80">
                            To help organizations grow through people centered strategy, operational excellence,
                            and culturally intelligent solutions that deliver measurable, lasting impact.
                        </p>
                    </div>
                    <div className="border border-black/10 bg-white/80 p-6">
                        <h3 className="text-sm uppercase tracking-[0.2em] text-foreground/60">Vision</h3>
                        <p className="mt-3 text-lg text-foreground/80">
                            To redefine how culture, technology, and strategy shape sustainable business growth
                            across Africa and beyond.
                        </p>
                    </div>
                </div>
                <div className="border border-black/10 bg-white/80 p-6">
                    <h3 className="text-sm uppercase tracking-[0.2em] text-foreground/60">Core Values</h3>
                    <ul className="mt-4 space-y-3 text-foreground/80">
                        {values.map((value) => (
                            <li key={value} className="text-sm md:text-base">
                                {value}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
}

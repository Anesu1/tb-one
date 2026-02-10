"use client";

const awards = [
    { name: "aurivon", title: "Agency of the Year 2024 - Winner", project: "Axionics Studio" },
    { name: "evaris Design Awards", title: "Best Integrated Marketing Website 2024", project: "NovaTech" },
    { name: "strova", title: "Site of the Day - March 2024", project: "Pulse Analytics" },
    { name: "lunare", title: "Top 10 Best Creative Campaigns 2024", project: "BrandLift" },
    { name: "fayora Awards", title: "Honoree - Best Professional Services Website 2023", project: "Axionics Studio" },
];

export default function Awards() {
    return (
        <section className="bg-background py-24">
            <div className="mx-auto max-w-6xl px-4 md:px-8">
                <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
                    <div className="space-y-4">
                        <h2 className="text-4xl font-black uppercase tracking-[0.2em]">Awards</h2>
                        <div className="text-xs uppercase tracking-[0.3em] text-foreground/60">(05)</div>
                    </div>
                    <div className="flex-1 space-y-6">
                        {awards.map((award) => (
                            <div key={award.name} className="border-b border-black/10 pb-6">
                                <div className="text-lg font-semibold">{award.name}</div>
                                <div className="mt-2 text-base">{award.title}</div>
                                <div className="text-sm text-foreground/70">{award.project}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

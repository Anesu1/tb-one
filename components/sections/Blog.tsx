"use client";

const posts = [
    {
        date: "April 6, 2025",
        category: "Engagement",
        title: "The essential guide to getting started with digital marketing",
        image: "https://cdn.prod.website-files.com/68b589019cc4d002e0470d5b/68bd1e207ec299de4374dbbe_Frame%202121453595.webp",
    },
    {
        date: "July 6, 2025",
        category: "Branding",
        title: "Why building a memorable brand is more than just a logo",
        image: "https://cdn.prod.website-files.com/68b589019cc4d002e0470d5b/68bd1df9a9e299f0ce80623d_Frame%202121453594.webp",
    },
    {
        date: "August 6, 2025",
        category: "Strategy",
        title: "How to create marketing campaigns that actually convert",
        image: "https://cdn.prod.website-files.com/68b589019cc4d002e0470d5b/68bd1de94137ac5f72231a1a_Frame%202121453600.png",
    },
];

export default function Blog() {
    return (
        <section id="blogs" className="bg-background py-24">
            <div className="mx-auto max-w-6xl px-4 md:px-8">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-foreground/60">
                        <img
                            src="https://cdn.prod.website-files.com/68b43184576293e25d6f4d51/68b548256ac21db37b38fee7_agency-icon.svg"
                            alt=""
                            className="h-4 w-4"
                        />
                        <span>Blogs</span>
                    </div>
                    <h3 className="text-4xl font-black tracking-tight md:text-5xl">mexora articles</h3>
                </div>

                <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {posts.map((post) => (
                        <article
                            key={post.title}
                            className="group overflow-hidden border border-black/10 bg-white/80 transition hover:-translate-y-1 hover:shadow-lg"
                        >
                            <div className="relative h-56 overflow-hidden">
                                <img
                                    src={post.image}
                                    alt={post.title}
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                            </div>
                            <div className="p-6">
                                <div className="flex items-center gap-3 text-xs text-foreground/60">
                                    <span>{post.date}</span>
                                    <span className="h-px w-6 bg-foreground/30" />
                                    <span>{post.category}</span>
                                </div>
                                <h4 className="mt-4 text-lg font-semibold">{post.title}</h4>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}

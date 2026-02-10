export default function Footer() {
    return (
        <div
            className="relative h-[640px]"
            style={{ clipPath: "polygon(0% 0, 100% 0%, 100% 100%, 0 100%)" }}
        >
            <div className="fixed bottom-0 h-[640px] w-full">
                <footer className="h-full bg-[#141312] text-[#f6f1e9] py-20 px-4 md:px-8 border-t border-white/10 flex flex-col justify-between">
                    <div className="container mx-auto">
                        <div className="flex justify-between items-start mb-16">
                            <span className="text-accent uppercase text-xs tracking-[0.3em]">Connect With Us</span>
                        </div>

                        <h2 className="text-[12vw] md:text-[10vw] leading-[0.85] font-black tracking-[-0.04em] mb-10 text-center">
                            LET'S TALK
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/10 pt-10">
                            <div>
                                <h3 className="text-xs uppercase tracking-[0.3em] mb-4 text-white/70">Focus</h3>
                                <ul className="space-y-2 text-white/60 text-sm">
                                    <li>Culture + Strategy</li>
                                    <li>Operational Excellence</li>
                                    <li>Culturally Intelligent Growth</li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-xs uppercase tracking-[0.3em] mb-4 text-white/70">Contact</h3>
                                <ul className="space-y-2 text-white/60 text-sm">
                                    <li>Sarah Andirade</li>
                                    <li>Managing Consultant</li>
                                    <li>+263 713 875 737</li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="text-xs uppercase tracking-[0.3em] mb-4 text-white/70">Scope</h3>
                                <p className="text-white/60 text-sm">
                                    Africa + Global partnerships supporting growth stage companies,
                                    enterprises, and international organizations.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="flex justify-between items-end text-xs uppercase tracking-[0.25em] text-white/40">
                        <p>(c) 2026 Think Bantu</p>
                        <p>All Rights Reserved</p>
                    </div>
                </footer>
            </div>
        </div>
    );
}

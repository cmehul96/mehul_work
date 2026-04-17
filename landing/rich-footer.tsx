"use client";

import { motion } from "framer-motion";
import { ForesightMascot } from "@/components/ui/foresight-mascot";

export default function RichFooter() {
    return (
        <footer className="relative border-t border-border/40 bg-background/95 backdrop-blur-sm overflow-hidden">
            {/* Subtle purple glow effect */}
            <div className="absolute -top-1/4 lg:-top-1/2 inset-x-0 mx-auto bg-primary/20 lg:bg-primary/30 rounded-full w-1/2 h-1/4 blur-[6rem] lg:blur-[10rem]" />

            {/* Top gradient line */}
            <div className="absolute top-0 w-4/5 mx-auto inset-x-0 h-px bg-gradient-to-r from-primary/0 via-primary/30 to-primary/0" />

            <div className="container relative z-10">
                {/* Main Footer Content */}
                <motion.div
                    className="py-12 md:py-16"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                    {/* Top Section */}
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-12 md:gap-12 mb-12 md:mb-12">
                        {/* Brand & Tagline */}
                        <div className="space-y-3 max-w-sm">
                            <motion.div
                                className="flex items-center gap-2.5 group"
                                whileHover={{ scale: 1.02 }}
                                transition={{ duration: 0.2 }}
                            >
                                <div className="scale-[0.8]">
                                    <ForesightMascot
                                        isVisible={true}
                                        isSpeaking={false}
                                        size="sm"
                                    />
                                </div>
                                <span className="text-xl md:text-2xl font-semibold tracking-tight text-foreground">
                                    Foresite
                                </span>
                            </motion.div>
                            <p className="text-sm text-muted-foreground leading-relaxed">
                                Your always-on research partner. Automating interviews
                                and actionable insight generation at scale.
                            </p>
                        </div>

                        {/* Links & Social */}
                        <div className="grid grid-cols-2 sm:flex sm:flex-row gap-8 md:gap-16">
                            {/* Legal Links */}
                            <div>
                                <h3 className="text-xs font-semibold text-foreground/80 uppercase tracking-wider mb-4">
                                    Legal
                                </h3>
                                <ul className="space-y-2">
                                    <li>
                                        <a
                                            href="/privacy-policy"
                                            className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 inline-block"
                                        >
                                            Privacy Policy
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="/terms-of-use"
                                            className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200 inline-block"
                                        >
                                            Terms of Use
                                        </a>
                                    </li>
                                </ul>
                            </div>

                            {/* Contact & Social */}
                            <div>
                                <h3 className="text-xs font-semibold text-foreground/80 uppercase tracking-wider mb-4">
                                    Connect
                                </h3>
                                <ul className="flex items-center gap-3">
                                    <li>
                                        <motion.a
                                            href="https://www.linkedin.com/company/theforesite/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-muted/50 text-muted-foreground hover:bg-primary/10 hover:text-primary transition-all duration-200"
                                            aria-label="LinkedIn"
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            <svg
                                                className="h-4 w-4"
                                                fill="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                                            </svg>
                                        </motion.a>
                                    </li>
                                    <li>
                                        <motion.a
                                            href="mailto:mehul@theforesite.com"
                                            className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-muted/50 text-muted-foreground hover:bg-primary/10 hover:text-primary transition-all duration-200"
                                            aria-label="Email"
                                            whileHover={{ scale: 1.1 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            <svg
                                                className="h-4 w-4"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2}
                                                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                                                />
                                            </svg>
                                        </motion.a>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Bottom Section */}
                    <div className="pt-6 md:pt-8 border-t border-border/40">
                        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 md:gap-4">
                            <p className="text-xs text-muted-foreground text-center sm:text-left">
                                © {new Date().getFullYear()} Foresite. All rights reserved.
                            </p>
                            <p className="text-xs text-muted-foreground text-center sm:text-right">
                                Built for researchers by researchers
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </footer>
    );
}

import Link from "next/link";
import { Instagram, Phone, Mail, MapPin } from "lucide-react";
import { Logo } from "@/components/branding/Logo";

const serviceAreas = [
    "Honolulu",
    "Kailua",
    "Kaneohe",
    "Pearl City",
    "Kapolei",
    "Ewa Beach",
    "North Shore",
    "All of Oahu",
];

export function Footer() {
    return (
        <footer className="bg-deep-black border-t border-white/10 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
                    {/* Brand Column */}
                    <div className="space-y-4">
                        <Logo className="h-[50px] w-auto" />
                        <p className="text-gray-400 text-sm leading-relaxed">
                            Helping people take their dreams to the next level. Oahu's trusted
                            general contractor for luxury renovations and custom builds.
                        </p>
                        <div className="flex space-x-4 pt-2">
                            <a
                                href="https://www.instagram.com/nextlevelcontractorshi"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-electric-cyan transition-colors"
                                aria-label="Instagram"
                            >
                                <Instagram className="w-6 h-6" />
                            </a>
                            {/* Add more social icons if needed */}
                        </div>
                    </div>

                    {/* Contact Column */}
                    <div>
                        <h3 className="font-display font-bold text-white text-lg mb-4">Contact Us</h3>
                        <ul className="space-y-3">
                            <li className="flex items-center text-gray-400 hover:text-white transition-colors">
                                <Phone className="w-4 h-4 mr-3 text-electric-cyan" />
                                <a href="tel:8085540894">808-554-0894</a>
                            </li>
                            <li className="flex items-center text-gray-400">
                                <Mail className="w-4 h-4 mr-3 text-electric-cyan" />
                                <a href="mailto:info@nextlevelcontractorshi.com" className="hover:text-white transition-colors">info@nextlevelcontractorshi.com</a>
                            </li>
                            <li className="flex items-start text-gray-400">
                                <MapPin className="w-4 h-4 mr-3 text-electric-cyan mt-1" />
                                <span>Oahu, Hawaii</span>
                            </li>
                        </ul>
                    </div>

                    {/* Quick Links Column */}
                    <div>
                        <h3 className="font-display font-bold text-white text-lg mb-4">Quick Links</h3>
                        <ul className="space-y-2">
                            {[
                                { name: "Home", href: "/" },
                                { name: "About Us", href: "#about" },
                                { name: "Services", href: "#services" },
                                { name: "Portfolio", href: "#portfolio" },
                                { name: "Contact", href: "#contact" }
                            ].map((item) => (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        className="text-gray-400 hover:text-electric-cyan text-sm transition-colors"
                                    >
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Service Areas Column */}
                    <div>
                        <h3 className="font-display font-bold text-white text-lg mb-4">Service Areas</h3>
                        <div className="flex flex-wrap gap-2">
                            {serviceAreas.map((area) => (
                                <span
                                    key={area}
                                    className="bg-white/5 text-gray-300 text-xs px-2 py-1 rounded border border-white/10"
                                >
                                    {area}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
                    <p>© 2026 Next Level Contractors Hawaii. All Rights Reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="/privacy" className="hover:text-white transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="hover:text-white transition-colors">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}

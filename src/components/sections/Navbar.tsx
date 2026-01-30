import { motion } from "framer-motion";
import { Menu, X, Scale } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { BookingModal } from "@/components/features/BookingModal";

export function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const links = [
        { href: "#features", label: "Áreas de Práctica" },
        { href: "#testimonials", label: "Testimonios" },
        { href: "#faq", label: "Preguntas" },
        { href: "#contact", label: "Contacto" },
    ];

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-200 shadow-sm">
            <div className="container mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
                <a href="#" className="flex items-center gap-2 text-xl font-bold tracking-tight text-[#002366]">
                    <Scale className="w-6 h-6" />
                    <span>Despacho Jurídico Zeron</span>
                </a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-gray-600 hover:text-[#002366] transition-colors"
                        >
                            {link.label}
                        </a>
                    ))}
                    <div className="flex items-center gap-4 ml-4">
                        <BookingModal 
                            trigger={<Button size="sm" className="bg-[#002366] text-white hover:bg-[#001540]">Atención 24/7</Button>} 
                        />
                    </div>
                </div>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-gray-900"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="md:hidden absolute top-20 left-0 right-0 bg-white border-b border-gray-200 p-4 flex flex-col gap-4 shadow-xl"
                >
                    {links.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-gray-600 hover:text-[#002366] transition-colors"
                            onClick={() => setIsOpen(false)}
                        >
                            {link.label}
                        </a>
                    ))}
                    <BookingModal 
                        trigger={<Button className="w-full bg-[#002366] text-white">Atención 24/7</Button>} 
                    />
                </motion.div>
            )}
        </nav>
    );
}
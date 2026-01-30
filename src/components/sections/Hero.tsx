import { motion } from "framer-motion";
import { ArrowRight, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BookingModal } from "@/components/features/BookingModal";

export function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 bg-[#002366] text-white">
            {/* Background Ambience */}
            <div 
                className="absolute inset-0 opacity-20 bg-cover bg-center pointer-events-none mix-blend-overlay"
                style={{ backgroundImage: "url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2000&auto=format&fit=crop')" }}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#002366]/90 via-[#002366]/80 to-white pointer-events-none" />

            <div className="container px-4 md:px-6 relative z-10 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                    className="px-4 py-1.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm mb-8"
                >
                    <span className="text-sm font-medium text-gray-200 flex items-center gap-2">
                        <Scale className="w-4 h-4" /> Defensa Legal Especializada
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 text-white"
                >
                    Defensa Penal y <br /> Asesoría Jurídica Profesional
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="max-w-2xl text-lg md:text-xl text-gray-300 mb-10 leading-relaxed"
                >
                    Justicia, experiencia y acompañamiento legal honesto las 24 horas en Pachuca de Soto. Transformamos desafíos legales en soluciones estratégicas.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="flex flex-col sm:flex-row gap-4 items-center"
                >
                    <BookingModal 
                        trigger={
                            <Button size="lg" className="bg-white text-[#002366] hover:bg-gray-100 border-none">
                                Solicitar Asesoría Urgente
                                <ArrowRight className="ml-2 w-4 h-4" />
                            </Button>
                        }
                    />
                    <Button size="lg" variant="outline" className="border-white/30 text-white hover:bg-white/10" onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}>
                        Conocer Áreas de Práctica
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
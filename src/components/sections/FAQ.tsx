import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        q: "¿Tienen servicio las 24 horas?",
        a: "Sí, entendemos que las emergencias legales no tienen horario. Contamos con una línea de atención urgente disponible las 24 horas del día, los 365 días del año.",
    },
    {
        q: "¿Cuál es el costo de la primera asesoría?",
        a: "Ofrecemos una primera evaluación breve sin costo para determinar la viabilidad de su caso. Para consultas profundas y revisión de expedientes, manejamos honorarios accesibles.",
    },
    {
        q: "¿Atienden casos fuera de Pachuca?",
        a: "Principalmente operamos en Pachuca y el estado de Hidalgo, pero tenemos capacidad para atender asuntos federales y colaborar en otras jurisdicciones según el caso.",
    },
];

export function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="faq" className="py-24 bg-gray-50 text-gray-900 px-4">
            <div className="container mx-auto max-w-3xl">
                <h2 className="text-3xl md:text-5xl font-bold text-center mb-16 tracking-tight text-[#002366]">Preguntas Frecuentes</h2>

                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <div key={i} className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                                className="flex items-center justify-between w-full p-6 text-left hover:bg-gray-50 transition-colors"
                            >
                                <span className="text-lg font-medium pr-8 text-[#002366]">{faq.q}</span>
                                {openIndex === i ? <Minus className="w-5 h-5 flex-shrink-0 text-gray-500" /> : <Plus className="w-5 h-5 flex-shrink-0 text-gray-500" />}
                            </button>

                            <AnimatePresence>
                                {openIndex === i && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="p-6 pt-0 text-gray-600 leading-relaxed">
                                            {faq.a}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
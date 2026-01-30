import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
    {
        quote: "Gracias al Licenciado Zeron pude resolver mi situación legal rápidamente. Su profesionalismo me dio mucha paz.",
        author: "María G.",
        role: "Caso Familiar",
    },
    {
        quote: "Excelente atención y disponibilidad. Me explicaron todo el proceso con claridad y honestidad.",
        author: "Roberto M.",
        role: "Asesoría Penal",
    },
    {
        quote: "Un equipo de abogados muy preparados. Lograron un resultado favorable en mi juicio de amparo.",
        author: "Elena R.",
        role: "Cliente Empresarial",
    },
];

export function Testimonials() {
    return (
        <section id="testimonials" className="py-24 bg-[#002366] text-white">
            <div className="container mx-auto px-4">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-3xl md:text-5xl font-bold text-center mb-16 tracking-tight"
                >
                    Lo Que Dicen Nuestros Clientes
                </motion.h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
                        >
                            <div className="flex gap-1 mb-4 text-yellow-400">
                                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                            </div>
                            <p className="text-lg text-gray-200 mb-6 leading-relaxed italic">"{t.quote}"</p>
                            <div>
                                <div className="font-semibold text-white">{t.author}</div>
                                <div className="text-sm text-gray-400">{t.role}</div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
import { motion } from "framer-motion";
import { Gavel, Users, ShieldCheck } from "lucide-react";

const features = [
    {
        icon: Gavel,
        title: "Defensa Penal",
        description: "Atención inmediata en detenciones, audiencias y procesos penales. Protegemos su libertad con estrategias sólidas."
    },
    {
        icon: Users,
        title: "Derecho Familiar",
        description: "Divorcios, pensiones alimenticias y custodia. Resolvemos conflictos familiares con un enfoque humano y eficaz."
    },
    {
        icon: ShieldCheck,
        title: "Amparos",
        description: "Protección federal contra actos de autoridad. Defendemos sus garantías constitucionales ante cualquier abuso."
    }
];

export function Features() {
    return (
        <section id="features" className="py-24 bg-white text-gray-900">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-[#002366]">Áreas de Práctica</h2>
                    <p className="text-gray-600 max-w-2xl mx-auto text-lg">Especialistas en la defensa de sus derechos con integridad y resultados.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2, duration: 0.6 }}
                            className="flex flex-col items-start p-8 bg-gray-50 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow"
                        >
                            <div className="w-14 h-14 rounded-lg bg-[#002366] flex items-center justify-center mb-6 text-white shadow-md">
                                <feature.icon className="w-7 h-7" />
                            </div>
                            <h3 className="text-2xl font-bold mb-3 text-gray-900">{feature.title}</h3>
                            <p className="text-gray-600 leading-relaxed">
                                {feature.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
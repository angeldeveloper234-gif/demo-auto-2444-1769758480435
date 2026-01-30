import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MapPin, Phone, Mail } from "lucide-react";

const schema = z.object({
    name: z.string().min(2, "El nombre es requerido"),
    email: z.string().email("Correo inválido"),
    phone: z.string().min(10, "Teléfono a 10 dígitos"),
    message: z.string().min(10, "El mensaje es muy corto"),
});

type FormData = z.infer<typeof schema>;

export function Contact() {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<FormData>({
        resolver: zodResolver(schema),
    });

    const onSubmit = async (data: FormData) => {
        console.log(data);
        await new Promise(resolve => setTimeout(resolve, 1000));
        alert("Mensaje enviado. Nos pondremos en contacto a la brevedad.");
    };

    return (
        <section id="contact" className="py-24 bg-gray-50 text-gray-900">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                    {/* Contact Info */}
                    <div>
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-5xl font-bold tracking-tight mb-6 text-[#002366]"
                        >
                            Ubicación y Contacto
                        </motion.h2>
                        <p className="text-gray-600 mb-8 text-lg">
                            Estamos disponibles para atender su caso con la urgencia y seriedad que requiere.
                        </p>

                        <div className="space-y-6 mb-10">
                            <div className="flex items-start gap-4">
                                <div className="bg-[#002366]/10 p-3 rounded-full text-[#002366]">
                                    <MapPin className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">Oficina Principal</h4>
                                    <p className="text-gray-600">Pachuca de Soto, Hidalgo, México.</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="bg-[#002366]/10 p-3 rounded-full text-[#002366]">
                                    <Phone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">Teléfono</h4>
                                    <p className="text-gray-600">Atención 24/7: +52 (771) 000-0000</p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="bg-[#002366]/10 p-3 rounded-full text-[#002366]">
                                    <Mail className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg">Correo Electrónico</h4>
                                    <p className="text-gray-600">contacto@despachozeron.com</p>
                                </div>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="w-full h-64 bg-gray-200 rounded-xl overflow-hidden border border-gray-300">
                            <iframe 
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3747.174573426876!2d-98.7352!3d20.1205!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjDCsDA3JzEzLjgiTiA5OMKwNDQnMDYuNyJX!5e0!3m2!1sen!2smx!4v1620000000000!5m2!1sen!2smx" 
                                width="100%" 
                                height="100%" 
                                style={{ border: 0 }} 
                                allowFullScreen 
                                loading="lazy"
                                title="Mapa Ubicación"
                            ></iframe>
                        </div>
                    </div>

                    {/* Form */}
                    <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
                        <h3 className="text-2xl font-bold mb-6 text-[#002366]">Envíenos un Mensaje</h3>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Nombre Completo</label>
                                <input
                                    {...register("name")}
                                    className={cn(
                                        "w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-[#002366] focus:ring-1 focus:ring-[#002366] transition-all",
                                        errors.name && "border-red-500"
                                    )}
                                    placeholder="Juan Pérez"
                                />
                                {errors.name && <span className="text-xs text-red-500">{errors.name.message}</span>}
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Correo</label>
                                    <input
                                        {...register("email")}
                                        className={cn(
                                            "w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-[#002366] focus:ring-1 focus:ring-[#002366] transition-all",
                                            errors.email && "border-red-500"
                                        )}
                                        placeholder="juan@ejemplo.com"
                                    />
                                    {errors.email && <span className="text-xs text-red-500">{errors.email.message}</span>}
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-700">Teléfono</label>
                                    <input
                                        {...register("phone")}
                                        className={cn(
                                            "w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-[#002366] focus:ring-1 focus:ring-[#002366] transition-all",
                                            errors.phone && "border-red-500"
                                        )}
                                        placeholder="771 123 4567"
                                    />
                                    {errors.phone && <span className="text-xs text-red-500">{errors.phone.message}</span>}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Detalles del Caso</label>
                                <textarea
                                    {...register("message")}
                                    rows={5}
                                    className={cn(
                                        "w-full bg-gray-50 border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-[#002366] focus:ring-1 focus:ring-[#002366] transition-all resize-none",
                                        errors.message && "border-red-500"
                                    )}
                                    placeholder="Describa brevemente su situación legal..."
                                />
                                {errors.message && <span className="text-xs text-red-500">{errors.message.message}</span>}
                            </div>

                            <Button type="submit" className="w-full bg-[#002366] hover:bg-[#001540] text-white py-6 text-lg" disabled={isSubmitting}>
                                {isSubmitting ? "Enviando..." : "Enviar Consulta"}
                            </Button>
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
}
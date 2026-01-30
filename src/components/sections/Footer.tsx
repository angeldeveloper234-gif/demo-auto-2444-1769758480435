import { Facebook, Instagram, Linkedin, Scale } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-[#001540] text-white pt-16 pb-8 border-t border-white/10">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <a href="#" className="flex items-center gap-2 text-2xl font-bold tracking-tight text-white mb-6">
                            <Scale className="w-6 h-6" />
                            <span>Despacho Jurídico Zeron</span>
                        </a>
                        <p className="text-gray-400 max-w-sm mb-6 leading-relaxed">
                            Defensa legal honesta, estratégica y comprometida con la justicia. 
                            Su tranquilidad es nuestra prioridad.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white hover:text-[#002366] transition-colors"><Facebook className="w-5 h-5" /></a>
                            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white hover:text-[#002366] transition-colors"><Instagram className="w-5 h-5" /></a>
                            <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-white hover:text-[#002366] transition-colors"><Linkedin className="w-5 h-5" /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-6 text-lg">Servicios</h4>
                        <ul className="space-y-3 text-gray-400">
                            <li><a href="#features" className="hover:text-white transition-colors">Defensa Penal</a></li>
                            <li><a href="#features" className="hover:text-white transition-colors">Derecho Familiar</a></li>
                            <li><a href="#features" className="hover:text-white transition-colors">Amparos</a></li>
                            <li><a href="#features" className="hover:text-white transition-colors">Asesoría Corporativa</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-semibold mb-6 text-lg">Contacto</h4>
                        <ul className="space-y-3 text-gray-400">
                            <li>Pachuca de Soto, Hidalgo</li>
                            <li>Tel: +52 (771) 000-0000</li>
                            <li>Email: contacto@despachozeron.com</li>
                            <li>Horario: 24 Horas</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
                    <p>© {new Date().getFullYear()} Despacho Jurídico Zeron. Todos los derechos reservados.</p>
                    <div className="flex gap-6">
                        <a href="#" className="hover:text-white transition-colors">Aviso de Privacidad</a>
                        <a href="#" className="hover:text-white transition-colors">Términos de Servicio</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
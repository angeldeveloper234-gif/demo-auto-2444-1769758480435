import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Scale } from "lucide-react";

const DISCLAIMER_TITLE = "Aviso Legal Importante";
const DISCLAIMER_BODY = `
  La información proporcionada en este sitio web es únicamente con fines informativos y no constituye asesoría legal formal. 
  Cada caso es único y requiere un análisis detallado por parte de un profesional. 
  El uso de este sitio no crea una relación abogado-cliente.
`;

export function DisclaimerModal() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const hasSeen = sessionStorage.getItem("seen-disclaimer");
        if (!hasSeen) {
            setIsOpen(true);
        }
    }, []);

    const handleClose = () => {
        sessionStorage.setItem("seen-disclaimer", "true");
        setIsOpen(false);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="bg-white border border-gray-200 rounded-2xl max-w-lg w-full p-6 shadow-2xl"
                    >
                        <div className="flex items-center gap-3 mb-4 text-[#002366]">
                            <Scale className="w-6 h-6" />
                            <h3 className="text-xl font-bold">{DISCLAIMER_TITLE}</h3>
                        </div>

                        <p className="text-gray-600 mb-6 leading-relaxed text-sm">
                            {DISCLAIMER_BODY}
                        </p>

                        <div className="flex justify-end gap-3">
                            <Button className="bg-[#002366] text-white hover:bg-[#001540]" onClick={handleClose}>
                                Entendido
                            </Button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
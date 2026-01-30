import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

const PHONE_NUMBER = "+527710000000";
const WHATSAPP_URL = "https://wa.me/527710000000";

export function StickyCallBar() {
    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-200 p-4 pb-safe flex gap-4 md:hidden shadow-[0_-4px_10px_rgba(0,0,0,0.1)]">
            <Button
                className="flex-1 bg-green-600 hover:bg-green-700 text-white border-none shadow-lg"
                onClick={() => window.open(WHATSAPP_URL, '_blank')}
            >
                <MessageCircle className="w-4 h-4 mr-2" />
                WhatsApp
            </Button>
            <Button
                className="flex-1 bg-[#002366] hover:bg-[#001540] text-white border-none shadow-lg"
                onClick={() => window.location.href = `tel:${PHONE_NUMBER}`}
            >
                <Phone className="w-4 h-4 mr-2" />
                Llamar
            </Button>
        </div>
    );
}
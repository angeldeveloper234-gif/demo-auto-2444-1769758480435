import {
    Navbar,
    Hero,
    Features,
    Testimonials,
    FAQ,
    Contact,
    Footer
} from "@/components/sections";
import {
    WhatsAppFloat,
    CookieConsent,
    ConsultationBanner,
    DisclaimerModal,
    StickyCallBar,
    AccessibilityMenu,
    BookingModal
} from "@/components/features";

function App() {
    return (
        <main className="bg-white text-gray-900 relative">
            <ConsultationBanner />

            <Navbar />
            <Hero />
            <Features />
            <Testimonials />
            <FAQ />
            <Contact />
            <Footer />

            {/* Floating Widgets */}
            <WhatsAppFloat />
            <StickyCallBar />
            <CookieConsent />
            <AccessibilityMenu />
            <DisclaimerModal />
            <div className="hidden">
                {/* Hidden trigger for modal, usually triggered by buttons in Hero/Nav */}
                <BookingModal />
            </div>
        </main>
    );
}

export default App;
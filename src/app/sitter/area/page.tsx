
import Link from "next/link";
import { ArrowLeft, MapPin, Navigation } from "lucide-react";

export default function SitterAreaPage() {
    return (
        <div className="min-h-screen bg-secondary/30 pb-24">
            <header className="bg-card border-b border-border sticky top-0 z-30">
                <div className="container mx-auto px-4 py-4 flex items-center gap-4">
                    <Link href="/sitter/profile" className="p-2 -ml-2 hover:bg-secondary rounded-full transaction-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="font-bold text-lg">Service Area</h1>
                </div>
            </header>

            <main className="container mx-auto px-4 py-6 max-w-2xl space-y-6">
                <div className="bg-card rounded-2xl p-6 border border-border shadow-sm text-center">
                    <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                        <MapPin className="w-8 h-8" />
                    </div>
                    <h2 className="font-bold text-xl mb-2">My Location</h2>
                    <p className="text-muted-foreground mb-6">123 Sukhumvit Soi 55, Watthana, Bangkok</p>

                    <button className="flex items-center justify-center gap-2 mx-auto text-primary font-bold hover:underline">
                        <Navigation className="w-4 h-4" /> Use Current Location
                    </button>
                </div>

                <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-lg">Service Radius</h3>
                        <span className="font-bold text-primary text-xl">5 km</span>
                    </div>

                    <input type="range" min="1" max="20" defaultValue="5" className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-primary mb-2" />
                    <div className="flex justify-between text-xs text-muted-foreground">
                        <span>1 km</span>
                        <span>20 km</span>
                    </div>

                    {/* Mock Map View */}
                    <div className="mt-8 relative h-64 rounded-2xl overflow-hidden bg-gray-200">
                        <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover opacity-60 grayscale" alt="Map" />

                        {/* Center Point */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-primary border-2 border-white rounded-full shadow-lg z-20"></div>

                        {/* Radius Circle */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary/20 border-2 border-primary rounded-full z-10 animate-pulse"></div>
                    </div>
                    <p className="text-center text-xs text-muted-foreground mt-4">Sitters closer to their clients are 2x more likely to get booked.</p>
                </div>

                <button className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-bold text-lg shadow-lg">
                    Save Location
                </button>
            </main>
        </div>
    );
}

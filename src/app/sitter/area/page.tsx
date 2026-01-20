
import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";

export default function ServiceAreaPage() {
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

            <main className="container mx-auto px-4 py-6 max-w-xl space-y-6">
                <div className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                    <div className="flex items-center gap-3 mb-4">
                        <MapPin className="w-6 h-6 text-primary" />
                        <div>
                            <h2 className="font-bold">Service Location</h2>
                            <p className="text-sm text-muted-foreground">Where you are based</p>
                        </div>
                    </div>

                    <input type="text" defaultValue="Sukhumvit Soi 55, Bangkok" className="w-full p-3 bg-secondary rounded-xl text-sm mb-4" />

                    {/* Map Placeholder */}
                    <div className="w-full h-48 bg-zinc-200 rounded-xl relative overflow-hidden mb-6">
                        <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover grayscale opacity-50" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <span className="bg-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">Map Preview</span>
                        </div>
                        {/* Radius Circle Mockup */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-primary/20 rounded-full border-2 border-primary/50"></div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex justify-between items-center">
                            <label className="font-bold text-sm">Service Radius</label>
                            <span className="font-bold text-primary">5 km</span>
                        </div>
                        <input type="range" min="1" max="25" defaultValue="5" className="w-full accent-primary" />
                        <div className="flex justify-between text-xs text-muted-foreground">
                            <span>1 km</span>
                            <span>25 km</span>
                        </div>
                    </div>
                </div>

                <button className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-bold text-lg shadow-lg">Save Area</button>
            </main>
        </div>
    );
}

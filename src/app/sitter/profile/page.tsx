
import Link from "next/link";
import { ArrowLeft, User, MapPin, Camera, Settings } from "lucide-react";

export default function SitterProfileEditPage() {
    return (
        <div className="min-h-screen bg-secondary/30 pb-24">
            <header className="bg-card border-b border-border sticky top-0 z-30">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/sitter/dashboard" className="text-sm font-medium hover:underline">← Dashboard</Link>
                    <h1 className="font-bold text-lg">My Sitter Profile</h1>
                    <div className="w-10"></div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8 max-w-xl space-y-6">
                {/* Profile Header Edit */}
                <div className="flex flex-col items-center gap-4">
                    <div className="relative">
                        <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-sm">
                            <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format&fit=crop" className="w-full h-full object-cover" />
                        </div>
                        <button className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-full shadow-md hover:scale-105 transition-transform">
                            <Camera className="w-4 h-4" />
                        </button>
                    </div>
                    <div className="text-center">
                        <h2 className="font-bold text-xl">Jane Doe</h2>
                        <p className="text-green-600 text-sm font-medium flex items-center justify-center gap-1">
                            ● Active & Visible
                        </p>
                    </div>
                </div>

                {/* Edit Sections */}
                <div className="space-y-4">
                    <div className="bg-card rounded-2xl p-4 border border-border">
                        <h3 className="font-bold mb-4 flex items-center gap-2">
                            <User className="w-5 h-5 text-primary" /> Bio & Experience
                        </h3>
                        <textarea className="w-full h-32 p-3 rounded-xl bg-secondary resize-none text-sm" defaultValue="Hi! I'm Jane, a lifelong animal lover..." />
                    </div>

                    <div className="bg-card rounded-2xl p-4 border border-border">
                        <h3 className="font-bold mb-4 flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-primary" /> Service Area
                        </h3>
                        <div className="h-40 bg-zinc-100 rounded-xl relative overflow-hidden mb-4">
                            <div className="absolute inset-0 flex items-center justify-center text-muted-foreground text-xs">
                                [Map Picker Placeholder]
                            </div>
                        </div>
                        <div className="flex items-center justify-between">
                            <span className="text-sm font-medium">Radius (km)</span>
                            <input type="range" className="w-1/2 accent-primary" defaultValue={5} />
                            <span className="font-bold w-8 text-right">5</span>
                        </div>
                    </div>

                    <Link href="/sitter/services" className="block bg-card rounded-2xl p-4 border border-border hover:border-primary/50 transition-colors">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <Settings className="w-5 h-5 text-primary" />
                                <span className="font-bold">Manage Services & Rates</span>
                            </div>
                            <span className="text-primary text-sm font-bold">Edit</span>
                        </div>
                    </Link>
                </div>

                <button className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-bold text-lg shadow-lg">
                    Save Changes
                </button>
            </main>
        </div>
    );
}


import Link from "next/link";
import { ArrowLeft, Clock, Plus } from "lucide-react";

export default function FeedingPage({ params }: { params: { id: string } }) {
    return (
        <div className="min-h-screen bg-secondary/30 pb-20">
            <header className="bg-primary text-primary-foreground sticky top-0 z-30">
                <div className="container mx-auto px-4 py-4 flex items-center gap-4">
                    <Link href={`/pets/${params.id}`} className="p-2 -ml-2 hover:bg-white/10 rounded-full transaction-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="font-bold text-lg">Feeding Scedule</h1>
                    <button className="ml-auto p-2 bg-white/20 text-white rounded-full hover:bg-white/30">
                        <Plus className="w-5 h-5" />
                    </button>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8 max-w-2xl space-y-6">
                {/* Schedule Cards */}
                <div className="space-y-4">
                    <div className="bg-card rounded-2xl p-6 border border-border shadow-sm flex items-center gap-6">
                        <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                            <Clock className="w-8 h-8" />
                        </div>
                        <div>
                            <h3 className="font-bold text-xl">Morning</h3>
                            <p className="text-2xl font-bold text-primary mt-1">07:00 AM</p>
                            <p className="text-muted-foreground text-sm mt-1">1.5 Cups • Dry Kibble</p>
                        </div>
                    </div>

                    <div className="bg-card rounded-2xl p-6 border border-border shadow-sm flex items-center gap-6">
                        <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                            <Clock className="w-8 h-8" />
                        </div>
                        <div>
                            <h3 className="font-bold text-xl">Evening</h3>
                            <p className="text-2xl font-bold text-primary mt-1">06:00 PM</p>
                            <p className="text-muted-foreground text-sm mt-1">1.5 Cups • Dry Kibble + Wet Food Topper</p>
                        </div>
                    </div>
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4">
                    <h3 className="font-bold text-yellow-800 mb-1">Dietary Notes</h3>
                    <p className="text-yellow-800/80 text-sm">Allergic to chicken based treats. Stick to beef or salmon.</p>
                </div>
            </main>
        </div>
    );
}

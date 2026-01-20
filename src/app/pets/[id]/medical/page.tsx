
import Link from "next/link";
import { ArrowLeft, Plus, History } from "lucide-react";

export default function MedicalHistoryPage({ params }: { params: { id: string } }) {
    return (
        <div className="min-h-screen bg-secondary/30 pb-20">
            <header className="bg-card border-b border-border sticky top-0 z-30">
                <div className="container mx-auto px-4 py-4 flex items-center gap-4">
                    <Link href={`/pets/${params.id}`} className="p-2 -ml-2 hover:bg-secondary rounded-full transaction-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="font-bold text-lg">Medical Records</h1>
                    <button className="ml-auto p-2 bg-primary/10 text-primary rounded-full hover:bg-primary/20">
                        <Plus className="w-5 h-5" />
                    </button>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8 max-w-2xl space-y-6">
                {/* Summary Card */}
                <div className="bg-blue-600 rounded-2xl p-6 text-white shadow-lg">
                    <h2 className="font-bold text-lg mb-2">Next Vaccine Due</h2>
                    <div className="flex items-end gap-2">
                        <span className="text-3xl font-bold">14</span>
                        <span className="text-blue-100 mb-1">Days left</span>
                    </div>
                    <p className="text-sm text-blue-100 mt-2">Rabies Booster • Dr. Smith</p>
                </div>

                {/* Timeline */}
                <div className="space-y-6">
                    <h3 className="font-bold text-muted-foreground uppercase text-sm tracking-wider">History</h3>

                    {[1, 2, 3].map((item) => (
                        <div key={item} className="flex gap-4">
                            <div className="flex flex-col items-center">
                                <div className="w-3 h-3 bg-primary rounded-full ring-4 ring-secondary"></div>
                                <div className="w-0.5 flex-1 bg-border my-2"></div>
                            </div>
                            <div className="pb-6">
                                <span className="text-xs text-muted-foreground font-medium">Oct 12, 2023</span>
                                <div className="bg-card p-4 rounded-xl border border-border shadow-sm mt-2 w-full">
                                    <h4 className="font-bold text-foreground">Annual Checkup</h4>
                                    <p className="text-sm text-muted-foreground mt-1">Weight: 28kg • Temp: Normal</p>
                                    <div className="mt-3 flex gap-2">
                                        <span className="text-xs bg-secondary px-2 py-1 rounded-md text-foreground">Vaccine</span>
                                        <span className="text-xs bg-secondary px-2 py-1 rounded-md text-foreground">Deworming</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}

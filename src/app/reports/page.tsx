
import Link from "next/link";
import { ArrowLeft, FileText, Download, BarChart3, PieChart } from "lucide-react";

export default function ReportsPage() {
    return (
        <div className="min-h-screen bg-secondary/30 pb-20">
            <header className="bg-card border-b border-border sticky top-0 z-30">
                <div className="container mx-auto px-4 py-4 flex items-center gap-4">
                    <Link href="/dashboard" className="p-2 -ml-2 hover:bg-secondary rounded-full transaction-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="font-bold text-lg">Reports & Analysis</h1>
                </div>
            </header>

            <main className="container mx-auto px-4 py-6 max-w-2xl space-y-6">
                {/* Export Options */}
                <section className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                    <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                        <FileText className="w-5 h-5 text-primary" /> Export Data
                    </h2>
                    <div className="space-y-3">
                        <button className="w-full flex justify-between items-center p-4 bg-secondary rounded-xl hover:bg-secondary/70 transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-red-100 text-red-600 rounded-lg flex items-center justify-center">
                                    <FileText className="w-5 h-5" />
                                </div>
                                <div className="text-left">
                                    <p className="font-bold text-sm">Pet Report PDF</p>
                                    <p className="text-xs text-muted-foreground">Detailed health & care info for Max</p>
                                </div>
                            </div>
                            <Download className="w-5 h-5 text-muted-foreground" />
                        </button>

                        <button className="w-full flex justify-between items-center p-4 bg-secondary rounded-xl hover:bg-secondary/70 transition-colors">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-green-100 text-green-600 rounded-lg flex items-center justify-center">
                                    <FileText className="w-5 h-5" />
                                </div>
                                <div className="text-left">
                                    <p className="font-bold text-sm">Expense Summary</p>
                                    <p className="text-xs text-muted-foreground">Monthly spending report</p>
                                </div>
                            </div>
                            <Download className="w-5 h-5 text-muted-foreground" />
                        </button>
                    </div>
                </section>

                {/* Charts Placeholder */}
                <section className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                    <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                        <BarChart3 className="w-5 h-5 text-primary" /> Care Statistics
                    </h2>
                    <div className="h-64 flex items-center justify-center bg-secondary/50 rounded-xl border border-dashed border-border text-muted-foreground">
                        [Chart Placeholder: Booking Frequency]
                    </div>
                </section>
            </main>
        </div>
    );
}

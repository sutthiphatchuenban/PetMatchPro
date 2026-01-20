
import Link from "next/link";
import { ArrowLeft, Download, FileText, PieChart, TrendingUp } from "lucide-react";

export default function ReportsPage() {
    return (
        <div className="min-h-screen bg-secondary/30 pb-24">
            <header className="bg-card border-b border-border sticky top-0 z-30">
                <div className="container mx-auto px-4 py-4 flex items-center gap-4">
                    <Link href="/dashboard" className="p-2 -ml-2 hover:bg-secondary rounded-full transaction-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="font-bold text-lg">Reports & Analytics</h1>
                </div>
            </header>

            <main className="container mx-auto px-4 py-6 max-w-2xl space-y-6">

                {/* Quick Exports */}
                <section>
                    <h2 className="font-bold text-lg mb-4">Export Data</h2>
                    <div className="grid grid-cols-2 gap-4">
                        <button className="bg-card p-4 rounded-2xl border border-border shadow-sm flex flex-col items-center gap-3 hover:border-primary/50 transition-colors group">
                            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                <FileText className="w-6 h-6" />
                            </div>
                            <span className="font-bold text-sm">Pet Profile (PDF)</span>
                        </button>
                        <button className="bg-card p-4 rounded-2xl border border-border shadow-sm flex flex-col items-center gap-3 hover:border-primary/50 transition-colors group">
                            <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Download className="w-6 h-6" />
                            </div>
                            <span className="font-bold text-sm">Expenses (CSV)</span>
                        </button>
                    </div>
                </section>

                {/* Charts Area (Mock) */}
                <section className="bg-white p-6 rounded-2xl border border-border shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="font-bold text-lg flex items-center gap-2">
                            <PieChart className="w-5 h-5 text-primary" /> Spending Activity
                        </h2>
                        <select className="text-xs bg-secondary px-2 py-1 rounded-lg outline-none">
                            <option>This Year</option>
                            <option>Last Year</option>
                        </select>
                    </div>

                    {/* Mock Pie Chart Visualization */}
                    <div className="flex items-center justify-center gap-8">
                        <div className="w-32 h-32 rounded-full border-[16px] border-primary border-r-orange-400 border-b-blue-400 rotate-45"></div>
                        <div className="space-y-2 text-sm">
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-primary rounded-full"></div> <span>Sitting (50%)</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-orange-400 rounded-full"></div> <span>Food (30%)</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-3 h-3 bg-blue-400 rounded-full"></div> <span>Vet (20%)</span>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="bg-white p-6 rounded-2xl border border-border shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="font-bold text-lg flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-green-600" /> Care Frequency
                        </h2>
                    </div>
                    <div className="h-32 flex items-end justify-between gap-2 px-2">
                        {[40, 60, 30, 80, 50, 90, 40].map((h, i) => (
                            <div key={i} className="w-full bg-primary/20 rounded-t-lg relative group">
                                <div style={{ height: `${h}%` }} className="absolute bottom-0 w-full bg-primary rounded-t-lg group-hover:bg-primary/80 transition-colors"></div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                        <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                    </div>
                </section>

            </main>
        </div>
    );
}

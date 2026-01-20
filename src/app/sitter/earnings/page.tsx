
import Link from "next/link";
import { ArrowLeft, TrendingUp, DollarSign, Download } from "lucide-react";

export default function EarningsPage() {
    return (
        <div className="min-h-screen bg-secondary/30 pb-24">
            <header className="bg-primary text-primary-foreground sticky top-0 z-30">
                <div className="container mx-auto px-4 py-4 flex items-center gap-4">
                    <Link href="/sitter/dashboard" className="p-2 -ml-2 hover:bg-white/10 rounded-full transaction-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="font-bold text-lg">Earnings</h1>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8 space-y-6">
                {/* Total Balance */}
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-border text-center">
                    <p className="text-muted-foreground font-medium mb-1">Available Balance</p>
                    <h2 className="text-4xl font-bold text-primary mb-4">฿4,250.00</h2>
                    <button className="w-full py-3 bg-primary text-white rounded-xl font-bold shadow-lg hover:brightness-110 transition-all">
                        Withdraw Funds
                    </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-card p-4 rounded-2xl border border-border">
                        <p className="text-xs text-muted-foreground mb-2">This Month</p>
                        <p className="text-xl font-bold flex items-center gap-1">
                            ฿12,500 <TrendingUp className="w-4 h-4 text-green-500" />
                        </p>
                    </div>
                    <div className="bg-card p-4 rounded-2xl border border-border">
                        <p className="text-xs text-muted-foreground mb-2">Pending</p>
                        <p className="text-xl font-bold text-orange-500">฿850</p>
                    </div>
                </div>

                {/* History */}
                <section>
                    <h3 className="font-bold text-lg mb-4">Transaction History</h3>
                    <div className="space-y-3">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="flex justify-between items-center bg-card p-4 rounded-xl border border-border">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                        <DollarSign className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="font-bold text-sm">Payout to Bank</p>
                                        <p className="text-xs text-muted-foreground">Oct 20, 2024</p>
                                    </div>
                                </div>
                                <span className="font-bold text-red-500">-฿2,000</span>
                            </div>
                        ))}
                        <div className="flex justify-between items-center bg-card p-4 rounded-xl border border-border">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                    <Download className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-bold text-sm">Booking #B-1002</p>
                                    <p className="text-xs text-muted-foreground">Oct 18, 2024</p>
                                </div>
                            </div>
                            <span className="font-bold text-green-600">+฿500</span>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}


import Link from "next/link";
import { ArrowLeft, Plus, DollarSign, Receipt } from "lucide-react";

export default function ExpensesPage() {
    return (
        <div className="min-h-screen bg-secondary/30 pb-20">
            <header className="bg-card border-b border-border sticky top-0 z-30">
                <div className="container mx-auto px-4 py-4 flex items-center gap-4">
                    <Link href="/dashboard" className="p-2 -ml-2 hover:bg-secondary rounded-full transaction-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="font-bold text-lg">My Expenses</h1>
                    <button className="ml-auto p-2 bg-primary/10 text-primary rounded-full hover:bg-primary/20">
                        <Plus className="w-5 h-5" />
                    </button>
                </div>
            </header>

            <main className="container mx-auto px-4 py-6 max-w-2xl space-y-6">
                {/* Summary Card */}
                <div className="bg-primary text-primary-foreground rounded-2xl p-6 shadow-lg">
                    <p className="opacity-80 text-sm mb-1">Total Spent This Month</p>
                    <h2 className="text-3xl font-bold">฿1,850.00</h2>
                    <div className="mt-4 flex gap-2">
                        <div className="bg-white/20 px-3 py-1 rounded-lg text-xs backdrop-blur-md">Food: ฿800</div>
                        <div className="bg-white/20 px-3 py-1 rounded-lg text-xs backdrop-blur-md">Vet: ฿500</div>
                    </div>
                </div>

                {/* List */}
                <div className="bg-card rounded-2xl border border-border overflow-hidden">
                    <div className="bg-secondary p-3 text-xs font-bold text-muted-foreground uppercase tracking-wider px-6">October 2024</div>
                    {[
                        { title: "Dog Walking", date: "Oct 24", amount: 350, icon: DollarSign, color: "bg-blue-100 text-blue-600" },
                        { title: "Premium Dog Food", date: "Oct 20", amount: 1200, icon: Receipt, color: "bg-orange-100 text-orange-600" },
                        { title: "Vaccination", date: "Oct 12", amount: 500, icon: Plus, color: "bg-red-100 text-red-600" }
                    ].map((item, i) => (
                        <div key={i} className="flex justify-between items-center p-4 border-b border-border last:border-0 hover:bg-secondary/30 transition-colors">
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-xl ${item.color} flex items-center justify-center`}>
                                    <item.icon className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-bold text-sm">{item.title}</p>
                                    <p className="text-xs text-muted-foreground">{item.date}</p>
                                </div>
                            </div>
                            <span className="font-bold">-฿{item.amount}</span>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}

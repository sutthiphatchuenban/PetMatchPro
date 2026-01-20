
import Link from "next/link";
import { ArrowLeft, Check, X, Clock } from "lucide-react";

export default function SitterBookingsPage() {
    return (
        <div className="min-h-screen bg-secondary/30 pb-24">
            <header className="bg-card border-b border-border sticky top-0 z-30">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/sitter/dashboard" className="text-sm font-medium hover:underline">← Dashboard</Link>
                    <h1 className="font-bold text-lg">Order Management</h1>
                    <div className="w-10"></div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-6 space-y-6">
                {/* Filter Tabs */}
                <div className="flex gap-2 overflow-x-auto pb-2">
                    <button className="px-4 py-2 bg-primary text-primary-foreground rounded-full text-sm font-bold whitespace-nowrap">Requests (2)</button>
                    <button className="px-4 py-2 bg-card border border-border rounded-full text-sm font-bold whitespace-nowrap hover:bg-secondary">Upcoming</button>
                    <button className="px-4 py-2 bg-card border border-border rounded-full text-sm font-bold whitespace-nowrap hover:bg-secondary">History</button>
                </div>

                <div className="space-y-4">
                    {/* Request 1 */}
                    <div className="bg-card rounded-2xl p-5 border border-border shadow-sm">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-xl overflow-hidden bg-secondary">
                                    <img src="https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=200&auto=format&fit=crop" className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Luna</h3>
                                    <p className="text-sm text-foreground/80">Owner: Sarah C.</p>
                                </div>
                            </div>
                            <span className="text-xs font-bold bg-orange-100 text-orange-700 px-2 py-1 rounded-md">PENDING</span>
                        </div>

                        <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                            <div className="bg-secondary p-3 rounded-xl">
                                <p className="text-muted-foreground text-xs">Service</p>
                                <p className="font-bold">Drop-in Visit</p>
                            </div>
                            <div className="bg-secondary p-3 rounded-xl">
                                <p className="text-muted-foreground text-xs">Date</p>
                                <p className="font-bold">Today, 2PM</p>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button className="flex-1 py-3 border border-border rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-destructive/10 hover:text-destructive transition-colors">
                                <X className="w-4 h-4" /> Decline
                            </button>
                            <button className="flex-1 py-3 bg-primary text-primary-foreground rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                                <Check className="w-4 h-4" /> Accept
                            </button>
                        </div>
                    </div>

                    {/* Request 2 */}
                    <div className="bg-card rounded-2xl p-5 border border-border shadow-sm opacity-90">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex gap-4">
                                <div className="w-12 h-12 rounded-xl overflow-hidden bg-secondary">
                                    <img src="https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=200&auto=format&fit=crop" className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Max</h3>
                                    <p className="text-sm text-foreground/80">Owner: John D.</p>
                                </div>
                            </div>
                            <span className="text-xs font-bold bg-orange-100 text-orange-700 px-2 py-1 rounded-md">PENDING</span>
                        </div>

                        <div className="text-sm mb-4 bg-secondary p-3 rounded-xl flex items-center gap-2">
                            <Clock className="w-4 h-4 text-muted-foreground" />
                            Tomorrow, 10:00 AM - 11:00 AM (1 Hr)
                        </div>

                        <div className="flex gap-3">
                            <button className="flex-1 py-3 border border-border rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-destructive/10 hover:text-destructive transition-colors">
                                Decline
                            </button>
                            <button className="flex-1 py-3 bg-primary text-primary-foreground rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity">
                                Accept
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

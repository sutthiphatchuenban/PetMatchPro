
import Link from "next/link";
import { DollarSign, CheckCircle, Star, Calendar, ChevronRight } from "lucide-react";

export default function SitterDashboardPage() {
    return (
        <div className="min-h-screen bg-secondary/30 pb-24">
            <header className="bg-card border-b border-border sticky top-0 z-30">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <h1 className="font-bold text-lg">Sitter Dashboard</h1>
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500"></span>
                        <span className="text-sm font-medium text-green-700">Online</span>
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-6 space-y-6">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-4">
                    <Link href="/sitter/earnings" className="bg-primary text-primary-foreground p-4 rounded-2xl shadow-lg">
                        <div className="flex items-start justify-between">
                            <DollarSign className="w-6 h-6 opacity-80" />
                            <span className="text-xs opacity-80 bg-white/20 px-2 py-0.5 rounded-md">This Month</span>
                        </div>
                        <div className="mt-4">
                            <span className="text-3xl font-bold">฿12.5k</span>
                            <p className="text-sm opacity-90">Total Earnings</p>
                        </div>
                    </Link>

                    <div className="bg-card p-4 rounded-2xl border border-border shadow-sm">
                        <div className="flex items-start justify-between text-yellow-500">
                            <Star className="w-6 h-6 fill-current" />
                            <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-md">4.9 Avg</span>
                        </div>
                        <div className="mt-4">
                            <span className="text-3xl font-bold">124</span>
                            <p className="text-sm text-muted-foreground">Reviews</p>
                        </div>
                    </div>
                </div>

                {/* New Requests */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="font-bold text-lg">New Requests</h2>
                        <Link href="/sitter/bookings" className="text-primary text-sm font-bold">See All</Link>
                    </div>

                    <div className="bg-card rounded-2xl p-5 border border-primary/20 shadow-md relative overflow-hidden">
                        <div className="absolute top-0 right-0 px-3 py-1 bg-primary text-white text-xs font-bold rounded-bl-xl">NEW</div>
                        <div className="flex gap-4">
                            <div className="w-14 h-14 rounded-xl bg-secondary overflow-hidden shrink-0">
                                <img src="https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=200&auto=format&fit=crop" className="w-full h-full object-cover" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">Luna</h3>
                                <p className="text-muted-foreground text-sm">Drop-in Visit • 30 Mins</p>
                                <p className="text-primary font-bold mt-1">Today, 02:00 PM</p>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3 mt-4">
                            <button className="py-2.5 rounded-xl border border-border font-bold hover:bg-secondary transition-colors">Decline</button>
                            <button className="py-2.5 rounded-xl bg-primary text-primary-foreground font-bold hover:opacity-90 transition-colors">Accept</button>
                        </div>
                    </div>
                </section>

                {/* Upcoming Schedule */}
                <section>
                    <h2 className="font-bold text-lg mb-4">Upcoming Schedule</h2>
                    <div className="space-y-3">
                        {[1, 2].map(i => (
                            <div key={i} className="flex gap-4 bg-card p-4 rounded-2xl border border-border">
                                <div className="flex flex-col items-center justify-center bg-secondary w-14 rounded-xl text-center p-2">
                                    <span className="text-xs text-muted-foreground uppercase font-bold">Oct</span>
                                    <span className="text-xl font-bold text-foreground">24</span>
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold">Dog Walking</h3>
                                    <p className="text-sm text-muted-foreground">with Max • 09:00 AM</p>
                                </div>
                                <ChevronRight className="w-5 h-5 text-muted-foreground self-center" />
                            </div>
                        ))}
                    </div>
                </section>

            </main>
        </div>
    );
}

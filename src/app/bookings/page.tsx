
import Link from "next/link";
import { Calendar, MapPin, MessageSquare, Clock, ArrowRight } from "lucide-react";

export default function BookingsPage() {
    return (
        <div className="min-h-screen bg-secondary/30 pb-20">
            <header className="bg-card border-b border-border sticky top-0 z-30">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/dashboard" className="text-sm font-medium hover:underline">← Back</Link>
                    <h1 className="font-bold text-lg">My Bookings</h1>
                    <div className="w-10"></div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                <div className="flex gap-2 mb-6 overflow-x-auto">
                    {["All", "Upcoming", "Completed", "Cancelled"].map((tab, i) => (
                        <button key={i} className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap ${i === 1 ? "bg-primary text-primary-foreground" : "bg-card border border-border"}`}>
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="space-y-4">
                    {/* Active Booking */}
                    <div className="bg-card rounded-2xl p-6 border border-border shadow-md">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-2xl">🐶</div>
                                <div>
                                    <h3 className="font-bold text-lg">Dog Walking</h3>
                                    <p className="text-muted-foreground text-sm">with Jane Doe</p>
                                </div>
                            </div>
                            <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">UPCOMING</span>
                        </div>

                        <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <Calendar className="w-4 h-4" />
                                <span>Oct 24, 2024</span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <Clock className="w-4 h-4" />
                                <span>09:00 AM</span>
                            </div>
                            <div className="col-span-2 flex items-center gap-2 text-muted-foreground">
                                <MapPin className="w-4 h-4" />
                                <span>Your Home</span>
                            </div>
                        </div>

                        <div className="flex gap-3 border-t border-border pt-4">
                            <button className="flex-1 py-2.5 rounded-xl border border-border font-medium hover:bg-secondary transition-colors">Details</button>
                            <button className="flex-1 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold hover:opacity-90 transition-colors">Chat</button>
                        </div>
                    </div>

                    {/* Past Booking */}
                    <div className="bg-card rounded-2xl p-6 border border-border opacity-75 hover:opacity-100 transition-opacity">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-purple-100 overflow-hidden relative">
                                    <img src="https://images.unsplash.com/photo-1573890839800-47856403612d?q=80&w=100&auto=format&fit=crop" alt="Pet" className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Drop-in Visit</h3>
                                    <p className="text-muted-foreground text-sm flex items-center gap-1">
                                        with <span className="font-medium text-foreground">Sarah Smith</span>
                                        <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=50&auto=format&fit=crop" className="w-4 h-4 rounded-full inline object-cover" />
                                    </p>
                                </div>
                            </div>
                            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">COMPLETED</span>
                        </div>

                        <p className="text-sm text-muted-foreground mb-4">
                            Everything went great! Luna was happy.
                        </p>

                        <div className="flex gap-3 border-t border-border pt-4">
                            <button className="flex-1 py-2.5 rounded-xl border border-border font-medium hover:bg-secondary transition-colors">View Report</button>
                            <button className="flex-1 py-2.5 rounded-xl border border-border font-medium hover:bg-secondary transition-colors">Book Again</button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

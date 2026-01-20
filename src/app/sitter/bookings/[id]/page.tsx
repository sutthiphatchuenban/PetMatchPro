
import Link from "next/link";
import { ArrowLeft, Clock, CheckCircle, MapPin, Phone, MessageSquare, Play, Upload } from "lucide-react";

export default function SitterBookingDetailPage({ params }: { params: { id: string } }) {
    return (
        <div className="min-h-screen bg-secondary/30 pb-24">
            <header className="bg-card border-b border-border sticky top-0 z-30">
                <div className="container mx-auto px-4 py-4 flex items-center gap-4">
                    <Link href="/sitter/bookings" className="p-2 -ml-2 hover:bg-secondary rounded-full transaction-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div>
                        <p className="text-xs text-muted-foreground">Order #B-1024</p>
                        <h1 className="font-bold text-lg">Drop-in Visit</h1>
                    </div>
                    <span className="ml-auto px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">IN PROGRESS</span>
                </div>
            </header>

            <main className="container mx-auto px-4 py-6 max-w-2xl space-y-6">

                {/* Action Floater */}
                <div className="bg-primary text-primary-foreground rounded-2xl p-6 shadow-lg flex items-center justify-between">
                    <div>
                        <p className="font-bold text-lg">Ongoing Job</p>
                        <p className="text-sm opacity-90">Started 15 mins ago</p>
                    </div>
                    <button className="px-6 py-3 bg-white text-primary font-bold rounded-xl shadow-sm hover:bg-gray-50 flex items-center gap-2">
                        Finish Job
                    </button>
                </div>

                {/* Pet Info */}
                <section className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                    <h3 className="font-bold text-lg mb-4">Pet to Care</h3>
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-xl overflow-hidden bg-secondary">
                            <img src="https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=200&auto=format&fit=crop" alt="Luna" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                            <h4 className="font-bold text-xl">Luna</h4>
                            <p className="text-sm text-muted-foreground">Cat • 2 Years</p>
                        </div>
                        <Link href="/pets/1" className="text-primary font-bold text-sm">View Profile</Link>
                    </div>
                    <div className="mt-4 bg-orange-100/50 p-3 rounded-xl border border-orange-100 text-orange-800 text-sm">
                        <strong>Note:</strong> Litter box is in the laundry room. Treats are in the top jar.
                    </div>
                </section>

                {/* Tasks / Checklist */}
                <section className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                    <h3 className="font-bold text-lg mb-4">Tasks</h3>
                    <div className="space-y-3">
                        <label className="flex items-center gap-3 p-3 bg-secondary/50 rounded-xl cursor-pointer">
                            <input type="checkbox" className="w-5 h-5 rounded-md accent-primary" />
                            <span className="font-medium">Refill food bowl</span>
                        </label>
                        <label className="flex items-center gap-3 p-3 bg-secondary/50 rounded-xl cursor-pointer">
                            <input type="checkbox" className="w-5 h-5 rounded-md accent-primary" />
                            <span className="font-medium">Clean litter box</span>
                        </label>
                        <label className="flex items-center gap-3 p-3 bg-secondary/50 rounded-xl cursor-pointer">
                            <input type="checkbox" className="w-5 h-5 rounded-md accent-primary" />
                            <span className="font-medium">Playtime (15 mins)</span>
                        </label>
                    </div>
                </section>

                {/* Job Report */}
                <section className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                    <h3 className="font-bold text-lg mb-4">Job Report</h3>
                    <textarea placeholder="Write a summary of your visit..." className="w-full p-4 rounded-xl bg-secondary min-h-[100px] mb-4 outline-none focus:ring-2 ring-primary/20"></textarea>

                    <div className="grid grid-cols-2 gap-4">
                        <button className="flex flex-col items-center justify-center gap-2 h-24 bg-secondary rounded-xl text-muted-foreground hover:bg-secondary/80 border-2 border-dashed border-border hover:border-primary/50 transition-colors">
                            <Upload className="w-6 h-6" />
                            <span className="text-xs font-bold">Add Photo</span>
                        </button>
                        <div className="h-24 bg-secondary rounded-xl overflow-hidden relative">
                            <img src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?q=80&w=200&auto=format&fit=crop" className="w-full h-full object-cover" />
                        </div>
                    </div>
                </section>

                {/* Owner Info */}
                <section className="flex gap-4">
                    <Link href="/sitter/chat/1" className="flex-1 py-4 bg-white border border-border rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-50">
                        <MessageSquare className="w-5 h-5 text-primary" /> Chat
                    </Link>
                    <button className="flex-1 py-4 bg-white border border-border rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-gray-50">
                        <Phone className="w-5 h-5 text-primary" /> Call
                    </button>
                </section>

            </main>
        </div>
    );
}

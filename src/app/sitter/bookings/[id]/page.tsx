
import Link from "next/link";
import { ArrowLeft, Calendar, User, CheckCircle, Upload, MessageSquare } from "lucide-react";

export default function SitterJobDetailPage({ params }: { params: { id: string } }) {
    return (
        <div className="min-h-screen bg-secondary/30 pb-24">
            <header className="bg-card border-b border-border sticky top-0 z-30">
                <div className="container mx-auto px-4 py-4 flex items-center gap-4">
                    <Link href="/sitter/bookings" className="p-2 -ml-2 hover:bg-secondary rounded-full transaction-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="font-bold text-lg">Job Details</h1>
                </div>
            </header>

            <main className="container mx-auto px-4 py-6 max-w-xl space-y-6">
                {/* Pet Info */}
                <div className="bg-card rounded-2xl p-6 border border-border shadow-sm flex gap-4">
                    <div className="w-20 h-20 rounded-xl bg-secondary overflow-hidden shrink-0">
                        <img src="https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=200&auto=format&fit=crop" className="w-full h-full object-cover" />
                    </div>
                    <div>
                        <h2 className="font-bold text-xl">Luna</h2>
                        <p className="text-muted-foreground text-sm">Cat • 2 Years</p>
                        <p className="text-orange-600 text-xs font-bold mt-2 bg-orange-100 px-2 py-0.5 rounded-md inline-block">Special Diet</p>
                    </div>
                </div>

                {/* Job Actions */}
                <div className="grid grid-cols-2 gap-4">
                    <button className="py-4 bg-green-500 text-white rounded-2xl font-bold shadow-lg hover:brightness-110 flex flex-col items-center gap-2">
                        <CheckCircle className="w-6 h-6" /> Start Job
                    </button>
                    <Link href="/sitter/chat/1" className="py-4 bg-card border border-border rounded-2xl font-bold hover:bg-secondary flex flex-col items-center gap-2">
                        <MessageSquare className="w-6 h-6 text-primary" /> Chat Owner
                    </Link>
                </div>

                {/* Info Cards */}
                <div className="space-y-4">
                    <div className="bg-card p-4 rounded-xl border border-border">
                        <h3 className="font-bold text-sm text-muted-foreground uppercase mb-2">Service</h3>
                        <div className="flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-primary" />
                            <span className="font-bold">Drop-in Visit • Today, 2:00 PM</span>
                        </div>
                    </div>

                    <div className="bg-card p-4 rounded-xl border border-border">
                        <h3 className="font-bold text-sm text-muted-foreground uppercase mb-2">Location</h3>
                        <p>123 Sukhumvit Soi 39, Bangkok</p>
                        <button className="text-primary text-sm font-bold mt-1">Open in Maps</button>
                    </div>

                    <div className="bg-card p-4 rounded-xl border border-border">
                        <h3 className="font-bold text-sm text-muted-foreground uppercase mb-2">Instructions</h3>
                        <p className="text-sm">Key is under the mat. Luna needs to be fed half a can of wet food. Please check the litter box.</p>
                    </div>
                </div>

                {/* Report Section */}
                <div className="bg-card rounded-2xl p-6 border border-border">
                    <h2 className="font-bold text-lg mb-4">Care Report</h2>
                    <div className="border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center justify-center text-muted-foreground bg-secondary/30">
                        <Upload className="w-8 h-8 mb-2" />
                        <p className="text-sm font-medium">Upload Photo/Video</p>
                    </div>
                </div>
            </main>
        </div>
    );
}

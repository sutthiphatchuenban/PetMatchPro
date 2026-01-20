
import Link from "next/link";
import { ArrowLeft, MapPin, Clock, CheckCircle, CreditCard, Shield, Phone, MessageSquare } from "lucide-react";

export default function BookingDetailPage({ params }: { params: { id: string } }) {
    return (
        <div className="min-h-screen bg-secondary/30 pb-24">
            <header className="bg-card border-b border-border sticky top-0 z-30">
                <div className="container mx-auto px-4 py-4 flex items-center gap-4">
                    <Link href="/bookings" className="p-2 -ml-2 hover:bg-secondary rounded-full transaction-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div className="flex-1">
                        <p className="text-xs text-muted-foreground">Booking #B-1024</p>
                        <h1 className="font-bold text-lg">Dog Walking</h1>
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">CONFIRMED</span>
                </div>
            </header>

            <main className="container mx-auto px-4 py-6 max-w-2xl space-y-6">

                {/* Status Card */}
                <div className="bg-gradient-to-br from-primary to-orange-400 rounded-2xl p-6 text-primary-foreground shadow-lg">
                    <div className="flex items-center gap-4 mb-6">
                        <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                            <Clock className="w-8 h-8" />
                        </div>
                        <div>
                            <h2 className="font-bold text-xl">Upcoming</h2>
                            <p className="opacity-90">Sitter will arrive in 2 days</p>
                        </div>
                    </div>
                    <div className="bg-white/10 rounded-xl p-4 flex justify-between items-center backdrop-blur-sm">
                        <div>
                            <p className="text-xs opacity-75">Date & Time</p>
                            <p className="font-bold">Oct 24, 09:00 AM</p>
                        </div>
                        <div className="h-8 w-px bg-white/20"></div>
                        <div className="text-right">
                            <p className="text-xs opacity-75">Duration</p>
                            <p className="font-bold">1 Hour</p>
                        </div>
                    </div>
                </div>

                {/* Sitter Info */}
                <section className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                    <h3 className="font-bold text-lg mb-4">Pet Sitter</h3>
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full overflow-hidden">
                            <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&auto=format&fit=crop" alt="Jane" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1">
                            <h4 className="font-bold">Jane Doe</h4>
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                <CheckCircle className="w-3 h-3 text-blue-500" /> Verified Sitter
                            </div>
                        </div>
                        <Link href="/chat/1" className="p-3 bg-secondary rounded-full text-primary hover:bg-primary hover:text-white transition-colors">
                            <MessageSquare className="w-5 h-5" />
                        </Link>
                        <button className="p-3 bg-secondary rounded-full text-primary hover:bg-primary hover:text-white transition-colors">
                            <Phone className="w-5 h-5" />
                        </button>
                    </div>
                </section>

                {/* Location */}
                <section className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                    <h3 className="font-bold text-lg mb-4">Location</h3>
                    <div className="flex gap-4">
                        <div className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center shrink-0">
                            <MapPin className="w-5 h-5 text-muted-foreground" />
                        </div>
                        <div>
                            <p className="font-medium">Home Location</p>
                            <p className="text-sm text-muted-foreground">123 Sukhumvit Soi 55, Watthana, Bangkok 10110</p>

                            {/* Fake Map */}
                            <div className="mt-4 h-32 bg-secondary rounded-xl w-full relative overflow-hidden">
                                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover opacity-50 grayscale" alt="Map" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <span className="px-3 py-1 bg-white shadow-sm rounded-full text-xs font-bold">View on Map</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Payment */}
                <section className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                    <h3 className="font-bold text-lg mb-4">Payment</h3>
                    <div className="flex justify-between items-center mb-4">
                        <div className="flex items-center gap-3">
                            <CreditCard className="w-5 h-5 text-muted-foreground" />
                            <span className="text-sm font-medium">Visa ending in 4242</span>
                        </div>
                        <span className="font-bold">฿350.00</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-green-600 bg-green-50 p-3 rounded-lg">
                        <Shield className="w-4 h-4" />
                        Payment secured by PetMatchPro Protection
                    </div>
                </section>

                {/* Actions */}
                <button className="w-full py-4 rounded-xl border-2 border-destructive/20 text-destructive font-bold hover:bg-destructive/5 transition-colors">
                    Cancel Booking
                </button>

            </main>
        </div>
    );
}

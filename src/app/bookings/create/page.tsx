
import Link from "next/link";
import { ArrowLeft, Calendar as CalendarIcon, Clock, MapPin, CreditCard, ChevronRight } from "lucide-react";

export default function BookingCreatePage() {
    return (
        <div className="min-h-screen bg-secondary/30 pb-24">
            {/* Header */}
            <header className="bg-white sticky top-0 z-20 border-b border-border">
                <div className="container mx-auto px-4 h-16 flex items-center gap-4">
                    <Link href="/sitters/1" className="p-2 hover:bg-secondary rounded-full transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="font-bold text-lg">Request Booking</h1>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                <div className="grid lg:grid-cols-3 gap-8">

                    {/* Form Steps */}
                    <div className="lg:col-span-2 space-y-6">

                        {/* 1. Service Details */}
                        <section className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                            <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                                <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">1</span>
                                Service Details
                            </h2>

                            <div className="grid md:grid-cols-2 gap-4 mb-4">
                                <div className="p-4 rounded-xl border-2 border-primary bg-primary/5 cursor-pointer transition-all">
                                    <div className="font-bold text-primary mb-1">Dog Walking</div>
                                    <div className="text-sm text-muted-foreground">45 minutes • GPS Tracked</div>
                                </div>
                                <div className="p-4 rounded-xl border border-border hover:border-primary/50 cursor-pointer transition-all">
                                    <div className="font-bold text-foreground mb-1">House Sitting</div>
                                    <div className="text-sm text-muted-foreground">Overnight care</div>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="text-sm font-medium mb-2 block">Select Dates</label>
                                    <div className="flex items-center gap-2 p-3 border border-border rounded-xl bg-background">
                                        <CalendarIcon className="w-5 h-5 text-muted-foreground" />
                                        <span className="text-foreground">Oct 24, 2024 - Oct 25, 2024</span>
                                    </div>
                                </div>
                                <div>
                                    <label className="text-sm font-medium mb-2 block">Time</label>
                                    <div className="flex items-center gap-2 p-3 border border-border rounded-xl bg-background">
                                        <Clock className="w-5 h-5 text-muted-foreground" />
                                        <span className="text-foreground">09:00 AM - 10:00 AM</span>
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* 2. Choose Pets */}
                        <section className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                            <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                                <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">2</span>
                                Who needs care?
                            </h2>

                            <div className="flex gap-4">
                                <div className="relative group cursor-pointer">
                                    <div className="w-24 h-24 rounded-2xl bg-secondary border-2 border-primary overflow-hidden relative">
                                        <img
                                            src="https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=300&auto=format&fit=crop"
                                            alt="Max"
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute top-2 right-2 w-5 h-5 bg-primary rounded-full flex items-center justify-center shadow-sm">
                                            <span className="text-white text-xs font-bold">✓</span>
                                        </div>
                                    </div>
                                    <p className="text-center font-medium mt-2">Max</p>
                                </div>

                                <div className="relative group cursor-pointer opacity-60 hover:opacity-100 transition-opacity">
                                    <div className="w-24 h-24 rounded-2xl bg-secondary border-2 border-transparent group-hover:border-primary/50 overflow-hidden relative">
                                        <img
                                            src="https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=300&auto=format&fit=crop"
                                            alt="Luna"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <p className="text-center font-medium mt-2">Luna</p>
                                </div>
                            </div>
                        </section>

                        {/* 3. Message */}
                        <section className="bg-card rounded-2xl p-6 border border-border shadow-sm">
                            <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                                <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">3</span>
                                Message for Sitter
                            </h2>
                            <textarea
                                className="w-full h-32 p-4 rounded-xl border border-border bg-background outline-none focus:ring-2 focus:ring-primary/20 resize-none"
                                placeholder="Share any special instructions, access codes, or feeding details..."
                            ></textarea>
                        </section>

                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-card rounded-2xl p-6 border border-border shadow-lg sticky top-24">
                            <h3 className="font-bold text-lg mb-6">Booking Summary</h3>

                            <div className="space-y-4 mb-6 pb-6 border-b border-border">
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Dog Walking x 2 dates</span>
                                    <span className="font-medium">฿700</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-muted-foreground">Service Fee</span>
                                    <span className="font-medium">฿50</span>
                                </div>
                            </div>

                            <div className="flex justify-between items-center mb-6">
                                <span className="font-bold text-lg">Total</span>
                                <span className="font-bold text-2xl text-primary">฿750</span>
                            </div>

                            <button className="w-full py-4 bg-primary text-primary-foreground rounded-xl font-bold shadow-lg shadow-primary/25 hover:opacity-90 transition-all mb-4">
                                Confirm & Pay
                            </button>

                            <p className="text-xs text-center text-muted-foreground">
                                You won&apos;t be charged until the sitter confirms.
                            </p>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
}

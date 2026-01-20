
import Link from "next/link";
import { ArrowLeft, Star, MapPin, Shield, Check, MessageSquare, Calendar } from "lucide-react";

export default function SitterProfilePage({ params }: { params: { id: string } }) {
    return (
        <div className="min-h-screen bg-background pb-24">
            {/* Hero/Header Image Area */}
            <div className="h-64 bg-secondary relative group">
                <div className="absolute inset-0 overflow-hidden">
                    <img
                        src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=2000&auto=format&fit=crop"
                        alt="Sitter Cover"
                        className="w-full h-full object-cover opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                </div>

                <button className="absolute top-6 left-6 p-2 rounded-full bg-white/50 backdrop-blur-md hover:bg-white transition-colors z-10 w-10 h-10 flex items-center justify-center">
                    <Link href="/sitters"><ArrowLeft className="w-6 h-6 text-foreground" /></Link>
                </button>

                <div className="absolute -bottom-16 left-0 right-0 px-4 z-20">
                    <div className="container mx-auto">
                        <div className="w-32 h-32 rounded-[2rem] bg-white p-2 shadow-xl mx-auto md:mx-0">
                            <div className="w-full h-full rounded-[1.5rem] bg-zinc-200 overflow-hidden relative">
                                <img
                                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop"
                                    alt="Profile"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="container mx-auto px-4 pt-20">
                <div className="grid md:grid-cols-3 gap-8">

                    {/* Main Info */}
                    <div className="md:col-span-2 space-y-8">
                        <div>
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                                <div>
                                    <h1 className="text-3xl font-bold flex items-center gap-2">
                                        Jane Doe
                                        <Shield className="w-6 h-6 text-primary" />
                                    </h1>
                                    <p className="text-muted-foreground flex items-center gap-2 mt-1">
                                        <MapPin className="w-4 h-4" /> Sukhumvit, Bangkok (5km radius)
                                    </p>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="text-center">
                                        <div className="text-2xl font-bold flex items-center gap-1">
                                            4.9 <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                                        </div>
                                        <p className="text-xs text-muted-foreground uppercase tracking-wide">124 Reviews</p>
                                    </div>
                                    <div className="h-10 w-px bg-border"></div>
                                    <div className="text-center">
                                        <div className="text-2xl font-bold">100%</div>
                                        <p className="text-xs text-muted-foreground uppercase tracking-wide">Reliable</p>
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {["Dog Walking", "House Sitting", "Cat Care", "Grooming Experience"].map((skill, i) => (
                                    <span key={i} className="px-3 py-1 bg-secondary rounded-lg text-sm font-medium text-foreground">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="border-t border-border pt-8">
                            <h2 className="text-xl font-bold mb-4">About Jane</h2>
                            <p className="text-muted-foreground leading-relaxed">
                                Hi! I&apos;m Jane, a lifelong animal lover with over 5 years of experience caring for dogs and cats of all sizes.
                                I believe every pet deserves special attention and love when their owners are away.
                                I&apos;m certified in Pet CPR and First Aid, so you can rest assured your fury friend is in safe hands.
                                <br /><br />
                                I provide daily photo updates and GPS tracking for all walks!
                            </p>
                        </div>

                        <div className="border-t border-border pt-8">
                            <h2 className="text-xl font-bold mb-6">Services & Rates</h2>
                            <div className="space-y-4">
                                {[
                                    { title: "Dog Walking", price: "฿350", unit: "per walk", desc: "45-minute walk with GPS tracking" },
                                    { title: "House Sitting", price: "฿1,200", unit: "per night", desc: "Overnight care in your home" },
                                    { title: "Drop-in Visit", price: "฿300", unit: "per visit", desc: "30-minute feeding and play time" },
                                ].map((service, i) => (
                                    <div key={i} className="flex justify-between items-center p-4 rounded-xl border border-border hover:border-primary/50 transition-colors">
                                        <div>
                                            <h3 className="font-bold">{service.title}</h3>
                                            <p className="text-sm text-muted-foreground">{service.desc}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-lg font-bold text-primary">{service.price}</p>
                                            <p className="text-xs text-muted-foreground">{service.unit}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sticky Booking Widget */}
                    <div className="relative">
                        <div className="sticky top-24 bg-card rounded-[1.5rem] shadow-xl shadow-primary/5 border border-border p-6 space-y-6">
                            <div className="text-center pb-4 border-b border-border">
                                <p className="text-muted-foreground text-sm mb-1">Starting at</p>
                                <p className="text-3xl font-bold text-primary">฿350<span className="text-base font-normal text-muted-foreground">/service</span></p>
                            </div>

                            <div className="space-y-3">
                                <Link href="/bookings/create" className="w-full py-4 bg-primary text-primary-foreground rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-all shadow-lg shadow-primary/20">
                                    <Calendar className="w-5 h-5" />
                                    Book Now
                                </Link>
                                <button className="w-full py-4 bg-secondary text-foreground rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-secondary/80 transition-all">
                                    <MessageSquare className="w-5 h-5" />
                                    Chat with Jane
                                </button>
                            </div>

                            <p className="text-xs text-center text-muted-foreground px-4">
                                <Shield className="w-3 h-3 inline mr-1" />
                                Bookings on PetMatchPro are covered by our premium insurance protection.
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}

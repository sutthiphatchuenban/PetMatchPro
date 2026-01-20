
import Link from "next/link";
import {
    LayoutDashboard,
    Search,
    MessageSquare,
    Calendar,
    Settings,
    LogOut,
    Bell,
    Plus,
    PawPrint,
    Clock,
    MapPin,
    ChevronRight
} from "lucide-react";
import Image from "next/image";

export default function DashboardPage() {
    return (
        <div className="min-h-screen bg-secondary/30 flex pb-24 lg:pb-0">
            {/* Sidebar */}
            <aside className="w-64 bg-card border-r border-border fixed h-full hidden lg:flex flex-col">
                <div className="p-6">
                    <Link href="/" className="flex items-center gap-2.5">
                        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-primary-foreground">
                            <PawPrint className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-lg tracking-tight">PetMatch<span className="text-primary">Pro</span></span>
                    </Link>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    <Link href="/dashboard" className="flex items-center gap-3 px-4 py-3 bg-primary/10 text-primary rounded-xl font-medium transition-colors">
                        <LayoutDashboard className="w-5 h-5" />
                        Dashboard
                    </Link>
                    <Link href="/sitters" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-secondary hover:text-foreground rounded-xl font-medium transition-colors">
                        <Search className="w-5 h-5" />
                        Find Sitter
                    </Link>
                    <Link href="/bookings" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-secondary hover:text-foreground rounded-xl font-medium transition-colors">
                        <Calendar className="w-5 h-5" />
                        My Bookings
                    </Link>
                    <Link href="/chat" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-secondary hover:text-foreground rounded-xl font-medium transition-colors">
                        <MessageSquare className="w-5 h-5" />
                        Messages
                        <span className="ml-auto w-5 h-5 bg-primary text-primary-foreground text-xs flex items-center justify-center rounded-full">2</span>
                    </Link>
                    <Link href="/pets" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-secondary hover:text-foreground rounded-xl font-medium transition-colors">
                        <PawPrint className="w-5 h-5" />
                        My Pets
                    </Link>
                </nav>

                <div className="p-4 border-t border-border mt-auto">
                    <Link href="/profile" className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-secondary hover:text-foreground rounded-xl font-medium transition-colors">
                        <Settings className="w-5 h-5" />
                        Settings
                    </Link>
                    <button className="w-full flex items-center gap-3 px-4 py-3 text-destructive hover:bg-destructive/10 rounded-xl font-medium transition-colors">
                        <LogOut className="w-5 h-5" />
                        Log Out
                    </button>
                </div>
            </aside>

            {/* Main Content */}
            <main className="lg:ml-64 flex-1 p-4 md:p-8">
                {/* Header */}
                <header className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">Good Morning, Sarah! ☀️</h1>
                        <p className="text-muted-foreground">Here&apos;s what&apos;s happening with your pets today.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors relative">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-card"></span>
                        </button>
                        <div className="flex items-center gap-3 pl-4 border-l border-border">
                            <div className="text-right hidden md:block">
                                <p className="text-sm font-medium text-foreground">Sarah Coleman</p>
                                <p className="text-xs text-muted-foreground">Pet Owner</p>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center overflow-hidden border border-border">
                                <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" alt="Sarah" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>
                </header>

                {/* content grid */}
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                    {/* Active Booking Card */}
                    <div className="md:col-span-2 bg-gradient-to-br from-primary to-orange-400 rounded-[1.5rem] p-6 text-primary-foreground relative overflow-hidden shadow-xl shadow-primary/20">
                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold mb-2">IN PROGRESS</span>
                                    <h2 className="text-2xl font-bold">Dog Walking with Jane D.</h2>
                                </div>
                                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center">
                                    <MapPin className="w-6 h-6" />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                <div className="bg-black/10 rounded-xl p-3">
                                    <p className="text-xs opacity-80 uppercase tracking-wider mb-1">Time Elapsed</p>
                                    <p className="text-xl font-mono font-bold">00:24:15</p>
                                </div>
                                <div className="bg-black/10 rounded-xl p-3">
                                    <p className="text-xs opacity-80 uppercase tracking-wider mb-1">Distance</p>
                                    <p className="text-xl font-mono font-bold">1.2 km</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-3">
                                <button className="px-5 py-2.5 bg-white text-primary font-bold rounded-lg shadow-lg hover:bg-white/90 transition-colors">
                                    Track GPS
                                </button>
                                <button className="px-5 py-2.5 bg-black/20 text-white font-bold rounded-lg hover:bg-black/30 transition-colors">
                                    Message
                                </button>
                            </div>
                        </div>

                        {/* Decorative circles */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                        <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
                    </div>

                    {/* Next Appointment */}
                    <div className="bg-card rounded-[1.5rem] p-6 border border-border flex flex-col justify-between">
                        <div>
                            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                                <Calendar className="w-5 h-5 text-primary" />
                                Next Up
                            </h3>
                            <div className="bg-secondary/50 rounded-xl p-4 mb-3 border border-border">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="text-2xl font-bold text-foreground">14</span>
                                    <div className="flex flex-col text-xs font-medium text-muted-foreground leading-tight">
                                        <span>OCT</span>
                                        <span>2024</span>
                                    </div>
                                </div>
                                <p className="font-bold text-foreground">Vet Appointment</p>
                                <p className="text-sm text-muted-foreground">Vaccination Update</p>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <Clock className="w-4 h-4" />
                                <span>10:00 AM - Happy Pet Clinic</span>
                            </div>
                        </div>
                        <button className="w-full mt-4 py-2 border border-border rounded-lg text-sm font-medium hover:bg-secondary transition-colors">
                            View Calendar
                        </button>
                    </div>
                </div>

                {/* My Pets Grid */}
                <section>
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-foreground">My Pets</h2>
                        <button className="flex items-center gap-2 text-sm font-bold text-primary hover:text-primary/80 transition-colors">
                            <Plus className="w-4 h-4" />
                            Add New Pet
                        </button>
                    </div>

                    <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {/* Pet Card 1 */}
                        <div className="bg-card rounded-[1.5rem] p-4 border border-border group hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5 cursor-pointer">
                            <div className="aspect-square rounded-2xl bg-secondary mb-4 relative overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=500&auto=format&fit=crop"
                                    alt="Golden Retriever"
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="font-bold text-lg">Max</h3>
                                <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full font-medium">Healthy</span>
                            </div>
                            <p className="text-sm text-muted-foreground mb-4">Golden Retriever • 3 Years</p>
                            <div className="flex items-center gap-2 p-3 bg-secondary/50 rounded-xl">
                                <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-lg flex items-center justify-center">
                                    <PawPrint className="w-4 h-4" />
                                </div>
                                <div className="text-xs">
                                    <p className="font-bold text-foreground">Last Walk</p>
                                    <p className="text-muted-foreground">Today, 8:00 AM</p>
                                </div>
                            </div>
                        </div>

                        {/* Pet Card 2 */}
                        <div className="bg-card rounded-[1.5rem] p-4 border border-border group hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5 cursor-pointer">
                            <div className="aspect-square rounded-2xl bg-secondary mb-4 relative overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=500&auto=format&fit=crop"
                                    alt="Siamese Cat"
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="font-bold text-lg">Luna</h3>
                                <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full font-medium">Checkup Soon</span>
                            </div>
                            <p className="text-sm text-muted-foreground mb-4">Siamese • 2 Years</p>
                            <div className="flex items-center gap-2 p-3 bg-secondary/50 rounded-xl">
                                <div className="w-8 h-8 bg-purple-100 text-purple-600 rounded-lg flex items-center justify-center">
                                    <Clock className="w-4 h-4" />
                                </div>
                                <div className="text-xs">
                                    <p className="font-bold text-foreground">Feeding</p>
                                    <p className="text-muted-foreground">In 2 hours</p>
                                </div>
                            </div>
                        </div>

                    </div>
                </section>

            </main>
        </div>
    );
}

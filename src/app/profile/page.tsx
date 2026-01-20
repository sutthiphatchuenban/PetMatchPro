
import Link from "next/link";
import { User, Shield, CreditCard, Bell, LogOut, ChevronRight, Settings } from "lucide-react";

export default function ProfilePage() {
    return (
        <div className="min-h-screen bg-secondary/30 pb-20">
            <header className="bg-card border-b border-border sticky top-0 z-30">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/dashboard" className="text-sm font-medium hover:underline">← Back</Link>
                    <h1 className="font-bold text-lg">Profile</h1>
                    <Link href="/settings" className="p-2 text-muted-foreground hover:text-foreground">
                        <Settings className="w-5 h-5" />
                    </Link>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8 max-w-2xl">

                {/* Profile Card */}
                <div className="flex items-center gap-4 mb-8">
                    <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-white shadow-sm">
                        <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop" alt="Profile" className="w-full h-full object-cover" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold">Sarah Coleman</h2>
                        <p className="text-muted-foreground">sarah.c@example.com</p>
                        <button className="text-sm text-primary font-bold mt-1">Edit Profile</button>
                    </div>
                </div>

                {/* Menu Sections */}
                <div className="space-y-6">

                    <section>
                        <h3 className="font-bold text-sm text-muted-foreground uppercase tracking-wider mb-3 ml-2">Account Settings</h3>
                        <div className="bg-card rounded-2xl border border-border overflow-hidden">
                            <Link href="#" className="flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors border-b border-border/50">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600"><User className="w-4 h-4" /></div>
                                    <span className="font-medium">Personal Information</span>
                                </div>
                                <ChevronRight className="w-4 h-4 text-muted-foreground" />
                            </Link>
                            <Link href="#" className="flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors border-b border-border/50">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center text-green-600"><Shield className="w-4 h-4" /></div>
                                    <span className="font-medium">Security & Privacy</span>
                                </div>
                                <ChevronRight className="w-4 h-4 text-muted-foreground" />
                            </Link>
                            <Link href="#" className="flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center text-orange-600"><CreditCard className="w-4 h-4" /></div>
                                    <span className="font-medium">Payments & Payouts</span>
                                </div>
                                <ChevronRight className="w-4 h-4 text-muted-foreground" />
                            </Link>
                        </div>
                    </section>

                    <section>
                        <h3 className="font-bold text-sm text-muted-foreground uppercase tracking-wider mb-3 ml-2">Preferences</h3>
                        <div className="bg-card rounded-2xl border border-border overflow-hidden">
                            <Link href="#" className="flex items-center justify-between p-4 hover:bg-secondary/50 transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-purple-100 flex items-center justify-center text-purple-600"><Bell className="w-4 h-4" /></div>
                                    <span className="font-medium">Notifications</span>
                                </div>
                                <ChevronRight className="w-4 h-4 text-muted-foreground" />
                            </Link>
                        </div>
                    </section>

                    <button className="w-full p-4 rounded-2xl bg-destructive/10 text-destructive font-bold flex items-center justify-center gap-2 hover:bg-destructive/20 transition-colors">
                        <LogOut className="w-5 h-5" />
                        Log Out
                    </button>

                </div>
            </main>
        </div>
    );
}

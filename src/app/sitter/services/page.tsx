
"use client";

import Link from "next/link";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";

export default function ServicesPage() {
    return (
        <div className="min-h-screen bg-secondary/30 pb-24">
            <header className="bg-card border-b border-border sticky top-0 z-30">
                <div className="container mx-auto px-4 py-4 flex items-center gap-4">
                    <Link href="/sitter/profile" className="p-2 -ml-2 hover:bg-secondary rounded-full transaction-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="font-bold text-lg">My Services</h1>
                    <button className="ml-auto p-2 bg-primary/10 text-primary rounded-full hover:bg-primary/20">
                        <Plus className="w-5 h-5" />
                    </button>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8 max-w-xl space-y-4">
                {/* Service Card 1 */}
                <div className="bg-card p-4 rounded-2xl border border-border shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-lg">Dog Walking</h3>
                        <div className="flex gap-2">
                            <div className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-md">Active</div>
                        </div>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">30-minute walk around the neighborhood.</p>
                    <div className="flex justify-between items-end border-t border-border pt-4">
                        <div>
                            <p className="text-xs text-muted-foreground">Rate</p>
                            <p className="font-bold text-xl text-primary">฿250<span className="text-sm text-muted-foreground font-normal">/walk</span></p>
                        </div>
                        <button className="text-muted-foreground hover:text-destructive">
                            <Trash2 className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Service Card 2 */}
                <div className="bg-card p-4 rounded-2xl border border-border shadow-sm">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="font-bold text-lg">House Sitting</h3>
                        <div className="flex gap-2">
                            <div className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-md">Active</div>
                        </div>
                    </div>
                    <p className="text-muted-foreground text-sm mb-4">Overnight care in the owner's home.</p>
                    <div className="flex justify-between items-end border-t border-border pt-4">
                        <div>
                            <p className="text-xs text-muted-foreground">Rate</p>
                            <p className="font-bold text-xl text-primary">฿800<span className="text-sm text-muted-foreground font-normal">/night</span></p>
                        </div>
                        <button className="text-muted-foreground hover:text-destructive">
                            <Trash2 className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
}

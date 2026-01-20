
import Link from "next/link";
import { ArrowLeft, Star, ThumbsUp } from "lucide-react";

export default function SitterReviewsPage() {
    return (
        <div className="min-h-screen bg-secondary/30 pb-24">
            <header className="bg-card border-b border-border sticky top-0 z-30">
                <div className="container mx-auto px-4 py-4 flex items-center gap-4">
                    <Link href="/sitter/dashboard" className="p-2 -ml-2 hover:bg-secondary rounded-full transaction-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="font-bold text-lg">My Reviews</h1>
                </div>
            </header>

            <main className="container mx-auto px-4 py-6 max-w-2xl">
                {/* Header Stats */}
                <div className="bg-card p-6 rounded-2xl border border-border shadow-sm mb-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-4xl font-black text-foreground">4.9</h1>
                        <div className="flex text-yellow-400 gap-1 my-1">
                            <Star className="w-4 h-4 fill-current" />
                            <Star className="w-4 h-4 fill-current" />
                            <Star className="w-4 h-4 fill-current" />
                            <Star className="w-4 h-4 fill-current" />
                            <Star className="w-4 h-4 fill-current" />
                        </div>
                        <p className="text-xs text-muted-foreground">Based on 124 reviews</p>
                    </div>
                    <div className="flex flex-col gap-1 items-end">
                        <div className="flex items-center gap-2 text-sm">
                            <span className="text-muted-foreground">5 stars</span>
                            <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden"><div className="w-[90%] h-full bg-yellow-400"></div></div>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <span className="text-muted-foreground">4 stars</span>
                            <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden"><div className="w-[8%] h-full bg-yellow-400"></div></div>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                            <span className="text-muted-foreground">3 stars</span>
                            <div className="w-24 h-2 bg-secondary rounded-full overflow-hidden"><div className="w-[2%] h-full bg-yellow-400"></div></div>
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    {[1, 2, 3, 4].map((i) => (
                        <div key={i} className="bg-card p-5 rounded-2xl border border-border shadow-sm">
                            <div className="flex justify-between items-start mb-3">
                                <div className="flex gap-3">
                                    <div className="w-10 h-10 rounded-full bg-secondary overflow-hidden">
                                        <img src={`https://i.pravatar.cc/100?img=${i + 20}`} className="w-full h-full object-cover" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm">Customer {i}</h4>
                                        <p className="text-xs text-muted-foreground">Oct {20 - i}, 2024</p>
                                    </div>
                                </div>
                                <div className="flex text-yellow-400 text-xs gap-0.5">
                                    <Star className="w-3 h-3 fill-current" />
                                    <Star className="w-3 h-3 fill-current" />
                                    <Star className="w-3 h-3 fill-current" />
                                    <Star className="w-3 h-3 fill-current" />
                                    <Star className="w-3 h-3 fill-current" />
                                </div>
                            </div>
                            <p className="text-sm text-foreground/80 leading-relaxed">
                                "Jane was amazing with our pup! She sent lots of photos and kept us updated. Would definitely book again."
                            </p>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}

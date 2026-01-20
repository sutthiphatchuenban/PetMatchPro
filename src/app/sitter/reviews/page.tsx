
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

            <main className="container mx-auto px-4 py-6 max-w-xl space-y-6">
                <div className="bg-card rounded-2xl p-6 text-center border border-border shadow-sm">
                    <h2 className="text-5xl font-black text-primary">4.9</h2>
                    <div className="flex justify-center gap-1 text-yellow-400 my-2">
                        <Star className="w-6 h-6 fill-current" />
                        <Star className="w-6 h-6 fill-current" />
                        <Star className="w-6 h-6 fill-current" />
                        <Star className="w-6 h-6 fill-current" />
                        <Star className="w-6 h-6 fill-current" />
                    </div>
                    <p className="text-muted-foreground font-medium">Based on 124 reviews</p>
                </div>

                <div className="space-y-4">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="bg-card p-5 rounded-2xl border border-border">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 bg-secondary rounded-full"></div>
                                    <span className="font-bold font-sm">Sarah C.</span>
                                </div>
                                <span className="text-xs text-muted-foreground">2 days ago</span>
                            </div>
                            <div className="flex text-yellow-400 w-3 h-3 gap-0.5 mb-2">
                                <Star className="fill-current" />
                                <Star className="fill-current" />
                                <Star className="fill-current" />
                                <Star className="fill-current" />
                                <Star className="fill-current" />
                            </div>
                            <p className="text-sm text-foreground/90">Jane was amazing with Luna! She sent lots of updates and photos. Highly recommended.</p>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}

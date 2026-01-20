
import Link from "next/link";
import { Plus, ChevronRight, MoreVertical } from "lucide-react";

export default function PetsPage() {
    return (
        <div className="min-h-screen bg-secondary/30 pb-20">
            <header className="bg-card border-b border-border sticky top-0 z-30">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/dashboard" className="text-sm font-medium hover:underline">← Back</Link>
                    <h1 className="font-bold text-lg">My Pets</h1>
                    <Link href="/pets/create" className="p-2 bg-primary/10 text-primary rounded-full hover:bg-primary/20 transition-colors">
                        <Plus className="w-5 h-5" />
                    </Link>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                <div className="grid gap-4">

                    {/* Pet Card 1 */}
                    <Link href="/pets/1" className="block">
                        <div className="bg-card rounded-2xl p-4 border border-border flex items-center gap-4 hover:shadow-lg transition-all group">
                            <div className="w-20 h-20 rounded-xl bg-secondary relative overflow-hidden shrink-0">
                                <img src="https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=200&auto=format&fit=crop" alt="Max" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-lg group-hover:text-primary transition-colors">Max</h3>
                                    <button className="text-muted-foreground"><MoreVertical className="w-5 h-5" /></button>
                                </div>
                                <p className="text-sm text-muted-foreground">Golden Retriever • 3 Years • 28kg</p>
                                <div className="flex gap-2 mt-2">
                                    <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-md font-medium">Vaccinated</span>
                                    <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded-md font-medium">Friendly</span>
                                </div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-muted-foreground" />
                        </div>
                    </Link>

                    {/* Pet Card 2 */}
                    <Link href="/pets/2" className="block">
                        <div className="bg-card rounded-2xl p-4 border border-border flex items-center gap-4 hover:shadow-lg transition-all group">
                            <div className="w-20 h-20 rounded-xl bg-secondary relative overflow-hidden shrink-0">
                                <img src="https://images.unsplash.com/photo-1543852786-1cf6624b9987?q=80&w=200&auto=format&fit=crop" alt="Luna" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-lg group-hover:text-primary transition-colors">Luna</h3>
                                    <button className="text-muted-foreground"><MoreVertical className="w-5 h-5" /></button>
                                </div>
                                <p className="text-sm text-muted-foreground">Siamese • 2 Years • 4kg</p>
                                <div className="flex gap-2 mt-2">
                                    <span className="text-xs px-2 py-1 bg-yellow-100 text-yellow-700 rounded-md font-medium">Indoor Only</span>
                                </div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-muted-foreground" />
                        </div>
                    </Link>

                </div>
            </main>
        </div>
    );
}

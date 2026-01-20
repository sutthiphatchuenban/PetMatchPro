
import Link from "next/link";
import { Search, MapPin, Filter, Star, Heart } from "lucide-react";

export default function SittersPage() {
    return (
        <div className="min-h-screen bg-secondary/30 pb-20">
            {/* Header */}
            <header className="bg-card border-b border-border sticky top-0 z-30">
                <div className="container mx-auto px-4 py-4">
                    <div className="flex items-center gap-4">
                        <Link href="/dashboard" className="text-muted-foreground hover:text-foreground font-medium text-sm">
                            ← Back
                        </Link>
                        <div className="flex-1 relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                            <input
                                type="text"
                                placeholder="Search by location or sitter name..."
                                className="w-full pl-12 pr-4 py-3 rounded-full bg-secondary border border-transparent focus:bg-background focus:border-primary outline-none transition-all"
                            />
                        </div>
                        <button className="p-3 rounded-full bg-secondary text-foreground hover:bg-secondary/80 transition-colors">
                            <Filter className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Quick Filters */}
                    <div className="flex gap-2 mt-4 overflow-x-auto pb-2 no-scrollbar">
                        {["Dog Walking", "House Sitting", "Drop-in Visits", "Grooming", "Vet Care"].map((tag, i) => (
                            <button key={i} className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${i === 0 ? "bg-primary text-primary-foreground" : "bg-card border border-border text-muted-foreground hover:text-foreground hover:border-primary/50"}`}>
                                {tag}
                            </button>
                        ))}
                    </div>
                </div>
            </header>

            {/* Sitter List */}
            <main className="container mx-auto px-4 py-8">
                <h1 className="text-xl font-bold mb-6">Nearby Pet Sitters</h1>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* Sitter Card 1 */}
                    {[1, 2, 3, 4, 5, 6].map((item) => (
                        <Link href={`/sitters/${item}`} key={item} className="block group">
                            <div className="bg-card rounded-[1.5rem] p-4 border border-border hover:shadow-xl hover:shadow-primary/5 hover:border-primary/30 transition-all duration-300">
                                <div className="flex gap-4">
                                    <div className="relative w-24 h-24 shrink-0 rounded-2xl overflow-hidden bg-secondary">
                                        {/* Placeholder Image */}
                                        <img
                                            src={`https://images.unsplash.com/photo-${[
                                                "1580489944761-15a19d654956",
                                                "1535713875002-d1d0cf377fde",
                                                "1527980965255-d3b416303d12",
                                                "1633332755192-727a05c4013d",
                                                "1438761681033-6461ffad8d80",
                                                "1573496359142-b8d87734a5a2"
                                            ][(item - 1) % 6]}?q=80&w=200&auto=format&fit=crop`}
                                            alt="Sitter Profile"
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <div className="absolute top-2 right-2 px-1.5 py-0.5 bg-white/90 backdrop-blur-sm rounded-md flex items-center gap-1 text-[10px] font-bold shadow-sm">
                                            <Star className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                                            4.9
                                        </div>
                                    </div>

                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <h3 className="font-bold text-lg text-foreground group-hover:text-primary transition-colors">Jane Doe</h3>
                                            <button className="text-muted-foreground hover:text-red-500 transition-colors">
                                                <Heart className="w-5 h-5" />
                                            </button>
                                        </div>
                                        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-2">
                                            <MapPin className="w-3 h-3" />
                                            <span>2.5 km away • Bangkok</span>
                                        </div>
                                        <p className="text-sm text-foreground/80 line-clamp-2 mb-3">
                                            Professional dog walker and animal lover. I have 5 years of experience with...
                                        </p>
                                        <div className="flex items-center justify-between mt-auto">
                                            <span className="text-primary font-bold">฿350<span className="text-muted-foreground text-xs font-normal">/walk</span></span>
                                            <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-md font-medium">Verified</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </main>
        </div>
    );
}

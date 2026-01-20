
import Link from "next/link";
import { ArrowLeft, Calculator, Stethoscope, Utensils, FileText, ChevronRight, Edit2 } from "lucide-react";

export default function PetDetailsPage({ params }: { params: { id: string } }) {
    return (
        <div className="min-h-screen bg-secondary/30 pb-20">
            <header className="bg-card/0 fixed top-0 w-full z-30 p-4">
                <div className="flex items-center justify-between">
                    <Link href="/pets" className="p-2 bg-white/50 backdrop-blur-md rounded-full shadow-sm hover:bg-white transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <Link href={`/pets/${params.id}/edit`} className="p-2 bg-white/50 backdrop-blur-md rounded-full shadow-sm hover:bg-white transition-colors">
                        <Edit2 className="w-5 h-5" />
                    </Link>
                </div>
            </header>

            {/* Hero Pet Image */}
            <div className="h-80 relative">
                <img
                    src="https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=1000&auto=format&fit=crop"
                    alt="Max"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                    <h1 className="text-4xl font-bold mb-1">Max</h1>
                    <p className="text-lg opacity-90">Golden Retriever • 3 Years</p>
                </div>
            </div>

            <main className="container mx-auto px-4 -mt-6 relative z-10">
                {/* Quick Stats */}
                <div className="bg-card rounded-2xl p-6 shadow-xl border border-border grid grid-cols-3 gap-4 mb-6">
                    <div className="text-center border-r border-border last:border-0">
                        <span className="block text-sm text-muted-foreground">Weight</span>
                        <span className="font-bold text-lg">28 kg</span>
                    </div>
                    <div className="text-center border-r border-border last:border-0">
                        <span className="block text-sm text-muted-foreground">Gender</span>
                        <span className="font-bold text-lg">Male</span>
                    </div>
                    <div className="text-center">
                        <span className="block text-sm text-muted-foreground">Age</span>
                        <span className="font-bold text-lg">3 Yrs</span>
                    </div>
                </div>

                <div className="space-y-6">
                    {/* About */}
                    <section>
                        <h2 className="font-bold text-lg mb-3">About Max</h2>
                        <p className="text-muted-foreground leading-relaxed">
                            Max is a super friendly and energetic Golden Retriever. He loves playing fetch, swimming, and getting belly rubs. He gets along well with other dogs but can be a bit too excited around small children initially.
                        </p>
                    </section>

                    {/* Care Modules */}
                    <section className="grid gap-3">
                        <Link href={`/pets/${params.id}/medical`} className="flex items-center gap-4 bg-card p-4 rounded-2xl border border-border hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                                <Stethoscope className="w-6 h-6" />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold">Medical Records</h3>
                                <p className="text-xs text-muted-foreground">Vaccines, Checkups</p>
                            </div>
                            <ChevronRight className="w-5 h-5 text-muted-foreground" />
                        </Link>

                        <Link href={`/pets/${params.id}/feeding`} className="flex items-center gap-4 bg-card p-4 rounded-2xl border border-border hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 rounded-xl bg-orange-100 text-orange-600 flex items-center justify-center">
                                <Utensils className="w-6 h-6" />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold">Feeding Schedule</h3>
                                <p className="text-xs text-muted-foreground">2 meals/day, 300g</p>
                            </div>
                            <ChevronRight className="w-5 h-5 text-muted-foreground" />
                        </Link>

                        <Link href="#" className="flex items-center gap-4 bg-card p-4 rounded-2xl border border-border hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 rounded-xl bg-purple-100 text-purple-600 flex items-center justify-center">
                                <FileText className="w-6 h-6" />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold">Documents</h3>
                                <p className="text-xs text-muted-foreground">Insurance, ID</p>
                            </div>
                            <ChevronRight className="w-5 h-5 text-muted-foreground" />
                        </Link>
                    </section>

                    {/* Active Status */}
                    <div className="bg-green-100/50 border border-green-200 p-4 rounded-2xl flex items-center gap-3">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-green-800 font-medium text-sm">Health status is good! Last checkup was 2 months ago.</span>
                    </div>
                </div>
            </main>
        </div>
    );
}

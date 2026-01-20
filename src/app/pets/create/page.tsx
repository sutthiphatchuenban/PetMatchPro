
import Link from "next/link";
import { ArrowLeft, Upload, Dog, Cat, Bird, AlertCircle } from "lucide-react";

export default function CreatePetPage() {
    return (
        <div className="min-h-screen bg-secondary/30 pb-20">
            <header className="bg-card border-b border-border sticky top-0 z-30">
                <div className="container mx-auto px-4 py-4 flex items-center gap-4">
                    <Link href="/pets" className="p-2 -ml-2 hover:bg-secondary rounded-full transaction-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="font-bold text-lg">Add New Pet</h1>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8 max-w-xl">
                <form className="space-y-6">
                    {/* Image Upload */}
                    <div className="flex flex-col items-center gap-4">
                        <div className="w-32 h-32 rounded-full bg-secondary border-2 border-dashed border-primary/50 flex flex-col items-center justify-center text-muted-foreground cursor-pointer hover:bg-primary/5 transition-colors">
                            <Upload className="w-8 h-8 mb-2" />
                            <span className="text-xs font-medium">Upload Photo</span>
                        </div>
                    </div>

                    {/* Basic Info */}
                    <div className="bg-card rounded-2xl p-6 border border-border space-y-4 shadow-sm">
                        <h2 className="font-bold text-lg">Basic Information</h2>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Pet Name</label>
                            <input type="text" placeholder="e.g. Max" className="w-full p-3 rounded-xl bg-secondary border-transparent focus:border-primary focus:ring-0 transition-colors placeholder:text-muted-foreground/50" />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Species</label>
                                <select className="w-full p-3 rounded-xl bg-secondary border-transparent focus:border-primary focus:ring-0 transition-colors">
                                    <option>Dog</option>
                                    <option>Cat</option>
                                    <option>Bird</option>
                                    <option>Rabbit</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Breed (Optional)</label>
                                <input type="text" placeholder="e.g. Golden Retriever" className="w-full p-3 rounded-xl bg-secondary border-transparent focus:border-primary focus:ring-0 transition-colors" />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Gender</label>
                                <div className="flex gap-2">
                                    <button type="button" className="flex-1 py-2 rounded-xl bg-primary text-primary-foreground font-medium">Male</button>
                                    <button type="button" className="flex-1 py-2 rounded-xl bg-secondary text-muted-foreground hover:bg-secondary/80 font-medium">Female</button>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Birth Date</label>
                                <input type="date" className="w-full p-3 rounded-xl bg-secondary border-transparent focus:border-primary focus:ring-0 transition-colors" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium">Weight (kg)</label>
                            <input type="number" placeholder="0.0" className="w-full p-3 rounded-xl bg-secondary border-transparent focus:border-primary focus:ring-0 transition-colors" />
                        </div>
                    </div>

                    {/* Details */}
                    <div className="bg-card rounded-2xl p-6 border border-border space-y-4 shadow-sm">
                        <h2 className="font-bold text-lg">Behavior & Health</h2>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Behavior Notes</label>
                            <textarea rows={3} placeholder="Friendly with kids, scared of thunder..." className="w-full p-3 rounded-xl bg-secondary border-transparent focus:border-primary focus:ring-0 transition-colors resize-none" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Medical Conditions (Optional)</label>
                            <textarea rows={2} placeholder="Allergies, chronic illness..." className="w-full p-3 rounded-xl bg-secondary border-transparent focus:border-primary focus:ring-0 transition-colors resize-none" />
                        </div>
                    </div>

                    {/* Submit */}
                    <div className="pt-4">
                        <button className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-bold text-lg shadow-lg hover:brightness-110 transition-all">
                            Add Pet Profile
                        </button>
                    </div>
                </form>
            </main>
        </div>
    );
}


import Link from "next/link";
import { ArrowLeft, Flag, Check, Trash2 } from "lucide-react";

export default function AdminReviewsPage() {
    return (
        <div className="min-h-screen bg-gray-50 flex">
            <aside className="w-64 bg-slate-900 text-slate-300 hidden lg:flex flex-col h-screen sticky top-0">
                <div className="p-6">
                    <h1 className="text-white font-bold text-xl tracking-tight">PetMatch<span className="text-blue-500">Admin</span></h1>
                </div>
                <nav className="flex-1 px-4 space-y-2">
                    <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded-xl transition-colors">← Back to Dashboard</Link>
                    <div className="px-4 py-3 bg-blue-600 text-white rounded-xl font-medium">Reviews & Issues</div>
                </nav>
            </aside>

            <main className="flex-1 p-8">
                <h1 className="text-2xl font-bold text-gray-800 mb-6">Reported Reviews</h1>

                <div className="space-y-4">
                    {[1, 2].map(i => (
                        <div key={i} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                            <div className="flex justify-between items-start mb-2">
                                <div className="flex items-center gap-2 mb-2">
                                    <Flag className="w-4 h-4 text-red-500" />
                                    <span className="text-sm font-bold text-red-600">Reported for Inappropriate Content</span>
                                </div>
                                <span className="text-xs text-gray-400">ID: #R-9382</span>
                            </div>
                            <p className="text-gray-800 italic bg-gray-50 p-3 rounded-lg border border-gray-100 mb-4">
                                "This sitter was terrible! Do not book! (Profanity...)"
                            </p>
                            <div className="flex gap-2">
                                <button className="flex items-center gap-2 px-4 py-2 border border-blue-200 text-blue-600 rounded-lg hover:bg-blue-50 text-sm font-medium">
                                    <Check className="w-4 h-4" /> Keep Review (Dismiss)
                                </button>
                                <button className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm font-medium">
                                    <Trash2 className="w-4 h-4" /> Delete Review
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}

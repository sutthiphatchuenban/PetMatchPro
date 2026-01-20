
"use client";

import Link from "next/link";
import { Star, MessageSquare, Flag, Trash2, ArrowLeft } from "lucide-react";

export default function AdminReviewsPage() {
    return (
        <div className="min-h-screen bg-gray-50 flex">
            <aside className="w-64 bg-slate-900 text-slate-300 hidden lg:flex flex-col h-screen sticky top-0">
                <div className="p-6">
                    <h1 className="text-white font-bold text-xl tracking-tight">PetMatch<span className="text-blue-500">Admin</span></h1>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded-xl transition-colors">
                        <Star className="w-5 h-5" /> Dashboard
                    </Link>
                    <Link href="/admin/reviews" className="flex items-center gap-3 px-4 py-3 bg-blue-600 text-white rounded-xl">
                        <MessageSquare className="w-5 h-5" /> Reviews
                    </Link>
                </nav>
            </aside>

            <main className="flex-1 p-8">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">Review Management</h1>
                    <div className="flex gap-2">
                        <button className="px-4 py-2 border border-gray-200 bg-white rounded-lg text-sm font-medium">All Reviews</button>
                        <button className="px-4 py-2 border border-red-200 bg-red-50 text-red-700 rounded-lg text-sm font-medium">Reported</button>
                    </div>
                </div>

                <div className="space-y-4 max-w-4xl">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex gap-4">
                                    <div className="w-10 h-10 rounded-full bg-gray-200"></div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="font-bold text-gray-900">User {i}</span>
                                            <span className="text-gray-400 text-sm">reviewed</span>
                                            <span className="font-bold text-blue-600">Sitter {i}</span>
                                        </div>
                                        <div className="flex text-yellow-400 text-xs gap-0.5 mt-1">
                                            <Star className="w-3 h-3 fill-current" />
                                            <Star className="w-3 h-3 fill-current" />
                                            <Star className="w-3 h-3 fill-current" />
                                            <Star className="w-3 h-3 fill-current" />
                                            <Star className="w-3 h-3 fill-current" />
                                        </div>
                                    </div>
                                </div>
                                <span className="text-xs text-gray-400">2 days ago</span>
                            </div>

                            <div className="bg-gray-50 p-4 rounded-lg text-sm text-gray-600 mb-4">
                                "Great service! My dog was so happy. Detailed feedback provided..."
                            </div>

                            <div className="flex gap-3 justify-end">
                                <button className="text-gray-500 hover:text-gray-900 text-sm font-medium">View Booking</button>
                                <button className="text-red-500 hover:text-red-700 text-sm font-medium flex items-center gap-1">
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

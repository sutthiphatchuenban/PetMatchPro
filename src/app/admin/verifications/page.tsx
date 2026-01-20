
"use client";

import Link from "next/link";
import { ArrowLeft, User, FileText, Check, X, ShieldAlert } from "lucide-react";

export default function AdminVerificationsPage() {
    return (
        <div className="min-h-screen bg-gray-50 flex">
            <aside className="w-64 bg-slate-900 text-slate-300 hidden lg:flex flex-col h-screen sticky top-0">
                <div className="p-6">
                    <h1 className="text-white font-bold text-xl tracking-tight">PetMatch<span className="text-blue-500">Admin</span></h1>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded-xl transition-colors">
                        <User className="w-5 h-5" /> Dashboard
                    </Link>
                    <Link href="/admin/verifications" className="flex items-center gap-3 px-4 py-3 bg-blue-600 text-white rounded-xl">
                        <ShieldAlert className="w-5 h-5" /> Verifications
                    </Link>
                </nav>
            </aside>

            <main className="flex-1 p-8">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">Sitter Verifications</h1>
                    <div className="flex gap-2">
                        <button className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg text-sm font-bold">Pending (4)</button>
                        <button className="px-4 py-2 hover:bg-gray-100 rounded-lg text-sm font-medium text-gray-500">History</button>
                    </div>
                </div>

                <div className="grid gap-6">
                    {[1, 2].map((i) => (
                        <div key={i} className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm flex flex-col md:flex-row gap-6">
                            <div className="w-full md:w-64 shrink-0 bg-gray-100 rounded-xl h-40 flex items-center justify-center relative overflow-hidden group cursor-pointer">
                                <FileText className="w-8 h-8 text-gray-400" />
                                <span className="absolute bottom-2 text-xs text-gray-500 font-medium">Click to view ID Card</span>
                                <img src="https://images.unsplash.com/photo-1555529733-14637d7a4cb9?q=80&w=400&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity" />
                            </div>

                            <div className="flex-1">
                                <div className="flex justify-between items-start mb-2">
                                    <div>
                                        <h3 className="font-bold text-lg text-gray-900">John Smith</h3>
                                        <p className="text-sm text-gray-500">Applied on Oct 24, 2024</p>
                                    </div>
                                    <span className="px-3 py-1 bg-orange-100 text-orange-700 text-xs font-bold rounded-full">PENDING REVIEW</span>
                                </div>

                                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-6">
                                    <p><strong>Email:</strong> john.s@example.com</p>
                                    <p><strong>Phone:</strong> 081-234-5678</p>
                                    <p><strong>Address:</strong> Bangkok, TH</p>
                                    <p><strong>Experience:</strong> 2 Years</p>
                                </div>

                                <div className="flex gap-3">
                                    <button className="px-6 py-2 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition-colors flex items-center gap-2">
                                        <Check className="w-4 h-4" /> Approve Sitter
                                    </button>
                                    <button className="px-6 py-2 border border-red-200 text-red-600 rounded-lg font-bold hover:bg-red-50 transition-colors flex items-center gap-2">
                                        <X className="w-4 h-4" /> Reject
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}

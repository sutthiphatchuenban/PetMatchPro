
import Link from "next/link";
import { ArrowLeft, Check, X, FileText } from "lucide-react";

export default function AdminVerificationsPage() {
    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar reused */}
            <aside className="w-64 bg-slate-900 text-slate-300 hidden lg:flex flex-col h-screen sticky top-0">
                <div className="p-6">
                    <h1 className="text-white font-bold text-xl tracking-tight">PetMatch<span className="text-blue-500">Admin</span></h1>
                </div>
                <nav className="flex-1 px-4 space-y-2">
                    <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded-xl transition-colors">← Back to Dashboard</Link>
                    <div className="px-4 py-3 bg-blue-600 text-white rounded-xl font-medium">Verifications</div>
                </nav>
            </aside>

            <main className="flex-1 p-8">
                <h1 className="text-2xl font-bold text-gray-800 mb-6">Sitter Verifications</h1>

                <div className="grid gap-4">
                    {[1, 2].map(i => (
                        <div key={i} className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm flex items-start justify-between">
                            <div className="flex gap-4">
                                <div className="w-16 h-16 bg-gray-100 rounded-lg"></div>
                                <div>
                                    <h3 className="font-bold text-lg">John Sitter {i}</h3>
                                    <p className="text-sm text-gray-500">Applied on Oct 20, 2024</p>
                                    <div className="flex gap-2 mt-2">
                                        <span className="flex items-center gap-1 text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-md border border-blue-100 cursor-pointer hover:bg-blue-100">
                                            <FileText className="w-3 h-3" /> ID Card
                                        </span>
                                        <span className="flex items-center gap-1 text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded-md border border-blue-100 cursor-pointer hover:bg-blue-100">
                                            <FileText className="w-3 h-3" /> Criminal Record
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button className="px-4 py-2 border border-red-200 text-red-600 rounded-lg hover:bg-red-50 font-medium">Reject</button>
                                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium shadow-sm">Approve</button>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}

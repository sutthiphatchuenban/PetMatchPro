
"use client";

import Link from "next/link";
import { ArrowLeft, Database, Search, Edit2, Trash2 } from "lucide-react";

export default function AdminPetsPage() {
    return (
        <div className="min-h-screen bg-gray-50 flex">
            <aside className="w-64 bg-slate-900 text-slate-300 hidden lg:flex flex-col h-screen sticky top-0">
                <div className="p-6">
                    <h1 className="text-white font-bold text-xl tracking-tight">PetMatch<span className="text-blue-500">Admin</span></h1>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded-xl transition-colors">
                        <Database className="w-5 h-5" /> Dashboard
                    </Link>
                    <Link href="/admin/pets" className="flex items-center gap-3 px-4 py-3 bg-blue-600 text-white rounded-xl">
                        <Database className="w-5 h-5" /> Pet Database
                    </Link>
                </nav>
            </aside>

            <main className="flex-1 p-8">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">Pet Database</h1>
                    <div className="relative">
                        <input type="text" placeholder="Search pets..." className="bg-white border border-gray-200 pl-10 pr-4 py-2 rounded-lg text-sm w-64 md:w-80" />
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                    <table className="w-full text-left text-sm text-gray-600">
                        <thead className="bg-gray-50 text-gray-500 font-medium uppercase text-xs">
                            <tr>
                                <th className="px-6 py-4">Pet</th>
                                <th className="px-6 py-4">Owner</th>
                                <th className="px-6 py-4">Species</th>
                                <th className="px-6 py-4">Breed</th>
                                <th className="px-6 py-4">Age</th>
                                <th className="px-6 py-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <tr key={i} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-gray-200 overflow-hidden">
                                            <img src={`https://images.unsplash.com/photo-${["1543852786-1cf6624b9987", "1552053831-71594a27632d", "1514888286974-6c03e2ca1dba"][i % 3]}?q=80&w=100&auto=format&fit=crop`} className="w-full h-full object-cover" />
                                        </div>
                                        <span className="font-bold text-gray-900">Pet Name {i}</span>
                                    </td>
                                    <td className="px-6 py-4">Owner {i}</td>
                                    <td className="px-6 py-4 capitalize">{i % 2 === 0 ? "Dog" : "Cat"}</td>
                                    <td className="px-6 py-4">N/A</td>
                                    <td className="px-6 py-4">{i + 1} yrs</td>
                                    <td className="px-6 py-4 flex gap-2">
                                        <button className="p-2 hover:bg-blue-50 text-blue-600 rounded-md transition-colors"><Edit2 className="w-4 h-4" /></button>
                                        <button className="p-2 hover:bg-red-50 text-red-600 rounded-md transition-colors"><Trash2 className="w-4 h-4" /></button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}

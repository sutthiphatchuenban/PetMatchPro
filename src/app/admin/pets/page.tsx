
import Link from "next/link";
import { ArrowLeft, Edit2, Trash2 } from "lucide-react";

export default function AdminPetsPage() {
    return (
        <div className="min-h-screen bg-gray-50 flex">
            <aside className="w-64 bg-slate-900 text-slate-300 hidden lg:flex flex-col h-screen sticky top-0">
                <div className="p-6">
                    <h1 className="text-white font-bold text-xl tracking-tight">PetMatch<span className="text-blue-500">Admin</span></h1>
                </div>
                <nav className="flex-1 px-4 space-y-2">
                    <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded-xl transition-colors">← Back to Dashboard</Link>
                    <div className="px-4 py-3 bg-blue-600 text-white rounded-xl font-medium">Pet Management</div>
                </nav>
            </aside>

            <main className="flex-1 p-8">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">All Pets</h1>
                    <input type="text" placeholder="Search pets..." className="bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm w-64" />
                </div>

                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                    <table className="w-full text-left text-sm text-gray-600">
                        <thead className="bg-gray-50 text-gray-500 font-medium uppercase text-xs">
                            <tr>
                                <th className="px-6 py-4">Pet</th>
                                <th className="px-6 py-4">Owner</th>
                                <th className="px-6 py-4">Type</th>
                                <th className="px-6 py-4">Breed</th>
                                <th className="px-6 py-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {[1, 2, 3, 4, 5].map(i => (
                                <tr key={i} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 flex items-center gap-3">
                                        <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                                        <span className="font-bold text-gray-900">Pet {i}</span>
                                    </td>
                                    <td className="px-6 py-4">Owner {i}</td>
                                    <td className="px-6 py-4">Dog</td>
                                    <td className="px-6 py-4">Golden Retriever</td>
                                    <td className="px-6 py-4 flex gap-2">
                                        <button className="p-1 hover:text-blue-600"><Edit2 className="w-4 h-4" /></button>
                                        <button className="p-1 hover:text-red-600"><Trash2 className="w-4 h-4" /></button>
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


import Link from "next/link";
import { ArrowLeft, MoreHorizontal, User } from "lucide-react";

export default function AdminUsersPage() {
    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar (Duplicate for demo) */}
            <aside className="w-64 bg-slate-900 text-slate-300 hidden lg:flex flex-col h-screen sticky top-0">
                <div className="p-6">
                    <h1 className="text-white font-bold text-xl tracking-tight">PetMatch<span className="text-blue-500">Admin</span></h1>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded-xl transition-colors">
                        <User className="w-5 h-5" /> Dashboard
                    </Link>
                    <Link href="/admin/users" className="flex items-center gap-3 px-4 py-3 bg-blue-600 text-white rounded-xl">
                        <User className="w-5 h-5" /> Users
                    </Link>
                </nav>
            </aside>

            <main className="flex-1 p-8">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">User Management</h1>
                    <input type="text" placeholder="Search users..." className="bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm w-64" />
                </div>

                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                    <table className="w-full text-left text-sm text-gray-600">
                        <thead className="bg-gray-50 text-gray-500 font-medium uppercase text-xs">
                            <tr>
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4">Role</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Joined</th>
                                <th className="px-6 py-4">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <tr key={i} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center font-bold text-gray-500 text-xs">U{i}</div>
                                        <div>
                                            <p className="font-bold text-gray-900">User Name {i}</p>
                                            <p className="text-xs">user{i}@example.com</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-md text-xs font-bold ${i % 2 === 0 ? "bg-orange-100 text-orange-700" : "bg-blue-100 text-blue-700"}`}>
                                            {i % 2 === 0 ? "Sitter" : "Owner"}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="text-green-600 font-medium">Active</span>
                                    </td>
                                    <td className="px-6 py-4">Oct 20, 2024</td>
                                    <td className="px-6 py-4">
                                        <button className="p-1 hover:bg-gray-100 rounded-md">
                                            <MoreHorizontal className="w-4 h-4" />
                                        </button>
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

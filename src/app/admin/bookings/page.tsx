
import Link from "next/link";
import { ArrowLeft, User, Calendar } from "lucide-react";

export default function AdminBookingsPage() {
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
                    <Link href="/admin/bookings" className="flex items-center gap-3 px-4 py-3 bg-blue-600 text-white rounded-xl">
                        <Calendar className="w-5 h-5" /> Bookings
                    </Link>
                </nav>
            </aside>

            <main className="flex-1 p-8">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">Booking Management</h1>
                    <input type="text" placeholder="Search ID..." className="bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm w-64" />
                </div>

                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                    <table className="w-full text-left text-sm text-gray-600">
                        <thead className="bg-gray-50 text-gray-500 font-medium uppercase text-xs">
                            <tr>
                                <th className="px-6 py-4">ID</th>
                                <th className="px-6 py-4">Sitter</th>
                                <th className="px-6 py-4">Customer</th>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Total</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <tr key={i} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 font-mono text-xs">#B-100{i}</td>
                                    <td className="px-6 py-4">Jane Doe</td>
                                    <td className="px-6 py-4">Customer {i}</td>
                                    <td className="px-6 py-4">Oct 24, 2024</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${i === 1 ? "bg-orange-100 text-orange-700" : "bg-green-100 text-green-700"}`}>
                                            {i === 1 ? "Pending" : "Completed"}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">฿350.00</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </main>
        </div>
    );
}

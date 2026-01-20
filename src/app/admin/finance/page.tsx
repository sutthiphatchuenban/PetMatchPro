
import Link from "next/link";
import { ArrowLeft, User, DollarSign } from "lucide-react";

export default function AdminFinancePage() {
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
                    <Link href="/admin/finance" className="flex items-center gap-3 px-4 py-3 bg-blue-600 text-white rounded-xl">
                        <DollarSign className="w-5 h-5" /> Finance
                    </Link>
                </nav>
            </aside>

            <main className="flex-1 p-8">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">Financial Overview</h1>
                    <div className="flex gap-2">
                        <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium">Export CSV</button>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-6 mb-8">
                    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                        <p className="text-sm text-gray-500">Total Revenue</p>
                        <h3 className="text-3xl font-bold text-gray-900">฿450,200</h3>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                        <p className="text-sm text-gray-500">Sitter Payouts (Pending)</p>
                        <h3 className="text-3xl font-bold text-orange-500">฿12,500</h3>
                    </div>
                    <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                        <p className="text-sm text-gray-500">Net Profit</p>
                        <h3 className="text-3xl font-bold text-green-600">฿45,020</h3>
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100">
                        <h3 className="font-bold text-gray-800">Recent Transactions</h3>
                    </div>
                    <table className="w-full text-left text-sm text-gray-600">
                        <thead className="bg-gray-50 text-gray-500 font-medium uppercase text-xs">
                            <tr>
                                <th className="px-6 py-4">Transaction ID</th>
                                <th className="px-6 py-4">Type</th>
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4">Amount</th>
                                <th className="px-6 py-4">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {[1, 2, 3, 4, 5].map((i) => (
                                <tr key={i} className="hover:bg-gray-50">
                                    <td className="px-6 py-4 font-mono text-xs">TX-{99999 - i}</td>
                                    <td className="px-6 py-4">Booking Payment</td>
                                    <td className="px-6 py-4">User {i}</td>
                                    <td className="px-6 py-4 text-green-600 font-bold">+฿350.00</td>
                                    <td className="px-6 py-4">
                                        <span className="text-green-600 font-medium">Success</span>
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

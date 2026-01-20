
import Link from "next/link";
import { Users, Calendar, DollarSign, Activity } from "lucide-react";

export default function AdminDashboardPage() {
    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 text-slate-300 hidden lg:flex flex-col h-screen sticky top-0">
                <div className="p-6">
                    <h1 className="text-white font-bold text-xl tracking-tight">PetMatch<span className="text-blue-500">Admin</span></h1>
                </div>
                <nav className="flex-1 px-4 space-y-2">
                    <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 bg-blue-600 text-white rounded-xl">
                        <Activity className="w-5 h-5" /> Dashboard
                    </Link>
                    <Link href="/admin/users" className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded-xl transition-colors">
                        <Users className="w-5 h-5" /> Users
                    </Link>
                    <Link href="/admin/bookings" className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded-xl transition-colors">
                        <Calendar className="w-5 h-5" /> Bookings
                    </Link>
                    <Link href="/admin/finance" className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded-xl transition-colors">
                        <DollarSign className="w-5 h-5" /> Finance
                    </Link>
                </nav>
                <div className="p-4 border-t border-slate-800">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-700"></div>
                        <div>
                            <p className="text-sm font-bold text-white">Admin User</p>
                            <p className="text-xs">Super Admin</p>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-y-auto">
                <header className="flex justify-between items-center mb-8">
                    <h2 className="text-2xl font-bold text-gray-800">System Overview</h2>
                    <button className="px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm font-medium hover:bg-gray-50">Download Report</button>
                </header>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {[
                        { label: "Total Users", value: "1,204", icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
                        { label: "Active Bookings", value: "85", icon: Calendar, color: "text-purple-600", bg: "bg-purple-100" },
                        { label: "Total Revenue", value: "฿450k", icon: DollarSign, color: "text-green-600", bg: "bg-green-100" },
                        { label: "Pending Verifications", value: "12", icon: Activity, color: "text-orange-600", bg: "bg-orange-100" },
                    ].map((stat, i) => (
                        <div key={i} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                            <div className="flex justify-between items-start mb-4">
                                <div className={`${stat.bg} ${stat.color} w-12 h-12 rounded-xl flex items-center justify-center`}>
                                    <stat.icon className="w-6 h-6" />
                                </div>
                                <span className="text-xs font-medium text-green-500 bg-green-50 px-2 py-1 rounded-full">+12%</span>
                            </div>
                            <h3 className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                            <p className="text-sm text-gray-500">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Recent Activity Table */}
                <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                    <div className="p-6 border-b border-gray-100 flex justify-between items-center">
                        <h3 className="font-bold text-lg text-gray-800">Recent Bookings</h3>
                        <Link href="#" className="text-blue-600 text-sm font-medium hover:underline">View All</Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-gray-600">
                            <thead className="bg-gray-50 text-gray-500 font-medium uppercase text-xs">
                                <tr>
                                    <th className="px-6 py-4">ID</th>
                                    <th className="px-6 py-4">User</th>
                                    <th className="px-6 py-4">Sitter</th>
                                    <th className="px-6 py-4">Service</th>
                                    <th className="px-6 py-4">Amount</th>
                                    <th className="px-6 py-4">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {[1, 2, 3, 4, 5].map((i) => (
                                    <tr key={i} className="hover:bg-gray-50 transition-colors">
                                        <td className="px-6 py-4 font-medium">#B-102{i}</td>
                                        <td className="px-6 py-4">Sarah Coleman</td>
                                        <td className="px-6 py-4">Jane Doe</td>
                                        <td className="px-6 py-4">Dog Walking</td>
                                        <td className="px-6 py-4">฿350</td>
                                        <td className="px-6 py-4">
                                            <span className="px-2 py-1 rounded-full bg-green-100 text-green-700 text-xs font-bold">Completed</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </main>
        </div>
    );
}


import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";

export default function AdminSettingsPage() {
    return (
        <div className="min-h-screen bg-gray-50 flex">
            <aside className="w-64 bg-slate-900 text-slate-300 hidden lg:flex flex-col h-screen sticky top-0">
                <div className="p-6">
                    <h1 className="text-white font-bold text-xl tracking-tight">PetMatch<span className="text-blue-500">Admin</span></h1>
                </div>
                <nav className="flex-1 px-4 space-y-2">
                    <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded-xl transition-colors">← Back to Dashboard</Link>
                    <div className="px-4 py-3 bg-blue-600 text-white rounded-xl font-medium">System Settings</div>
                </nav>
            </aside>

            <main className="flex-1 p-8">
                <header className="flex justify-between items-center mb-8">
                    <h1 className="text-2xl font-bold text-gray-800">Global Settings</h1>
                    <button className="flex items-center gap-2 px-6 py-2 bg-primary text-white rounded-lg font-bold shadow-md hover:brightness-110">
                        <Save className="w-4 h-4" /> Save Changes
                    </button>
                </header>

                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
                    <h2 className="font-bold text-lg mb-4 text-gray-800 border-b border-gray-100 pb-2">Fee Configuration</h2>
                    <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Service Fee (%)</label>
                            <input type="number" defaultValue="15" className="w-full p-2 border border-gray-300 rounded-lg" />
                            <p className="text-xs text-gray-500">Percentage taken from each booking.</p>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-700">Minimum Service Price (฿)</label>
                            <input type="number" defaultValue="200" className="w-full p-2 border border-gray-300 rounded-lg" />
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
                    <h2 className="font-bold text-lg mb-4 text-gray-800 border-b border-gray-100 pb-2">System Maintenance</h2>
                    <div className="flex items-center justify-between py-4">
                        <div>
                            <h3 className="font-medium text-gray-900">Maintenance Mode</h3>
                            <p className="text-sm text-gray-500">Prevent new logins and bookings.</p>
                        </div>
                        <div className="w-12 h-6 bg-gray-200 rounded-full relative cursor-pointer">
                            <div className="w-5 h-5 bg-white rounded-full shadow-sm absolute top-0.5 left-0.5"></div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}


"use client";

import Link from "next/link";
import { Settings, Save, Bell, Shield, Wallet } from "lucide-react";

export default function AdminSettingsPage() {
    return (
        <div className="min-h-screen bg-gray-50 flex">
            <aside className="w-64 bg-slate-900 text-slate-300 hidden lg:flex flex-col h-screen sticky top-0">
                <div className="p-6">
                    <h1 className="text-white font-bold text-xl tracking-tight">PetMatch<span className="text-blue-500">Admin</span></h1>
                </div>

                <nav className="flex-1 px-4 space-y-2">
                    <Link href="/admin/dashboard" className="flex items-center gap-3 px-4 py-3 hover:bg-slate-800 rounded-xl transition-colors">
                        <Settings className="w-5 h-5" /> Dashboard
                    </Link>
                    <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-3 bg-blue-600 text-white rounded-xl">
                        <Settings className="w-5 h-5" /> Settings
                    </Link>
                </nav>
            </aside>

            <main className="flex-1 p-8">
                <div className="flex justify-between items-center mb-6">
                    <h1 className="text-2xl font-bold text-gray-800">System Settings</h1>
                    <button className="px-6 py-2 bg-blue-600 text-white rounded-lg font-bold flex items-center gap-2 hover:bg-blue-700">
                        <Save className="w-4 h-4" /> Save Changes
                    </button>
                </div>

                <div className="grid gap-6 max-w-4xl">

                    {/* Fees Section */}
                    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                        <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
                            <Wallet className="w-5 h-5 text-gray-500" /> Platform Fees
                        </h3>
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Service Fee (%)</label>
                                <input type="number" defaultValue={10} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg" />
                                <p className="text-xs text-gray-500">Percentage taken from every booking.</p>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Minimum Payout (฿)</label>
                                <input type="number" defaultValue={500} className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg" />
                            </div>
                        </div>
                    </div>

                    {/* Notifications Section */}
                    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                        <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
                            <Bell className="w-5 h-5 text-gray-500" /> System Notifications
                        </h3>
                        <div className="space-y-4">
                            <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer">
                                <span className="text-sm font-medium text-gray-700">Email Alerts for New Signups</span>
                                <input type="checkbox" defaultChecked className="w-5 h-5 accent-blue-600" />
                            </label>
                            <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer">
                                <span className="text-sm font-medium text-gray-700">SMS Alerts for Major Errors</span>
                                <input type="checkbox" className="w-5 h-5 accent-blue-600" />
                            </label>
                        </div>
                    </div>

                    {/* Security Section */}
                    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                        <h3 className="font-bold text-lg text-gray-900 mb-4 flex items-center gap-2">
                            <Shield className="w-5 h-5 text-gray-500" /> Security & Access
                        </h3>
                        <div className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-gray-700">Require Document Verification for Sitters?</label>
                                <select className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg">
                                    <option>Yes, Mandatory</option>
                                    <option>No, Optional</option>
                                </select>
                            </div>
                            <div className="pt-4 border-t border-gray-100">
                                <button className="text-red-600 font-bold hover:underline text-sm">Reset All Settings to Default</button>
                            </div>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
}

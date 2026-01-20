
import Link from "next/link";
import { ArrowLeft, Bell } from "lucide-react";

export default function NotificationsPage() {
    return (
        <div className="min-h-screen bg-secondary/30 pb-20">
            <header className="bg-card border-b border-border sticky top-0 z-30">
                <div className="container mx-auto px-4 py-4 flex items-center gap-4">
                    <Link href="/dashboard" className="p-2 -ml-2 hover:bg-secondary rounded-full transaction-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="font-bold text-lg">Notifications</h1>
                </div>
            </header>

            <main className="container mx-auto px-4 py-0 max-w-2xl">
                <div className="divide-y divide-border">
                    {[
                        { title: "Booking Confirmed", desc: "Jane Doe accepted your booking for Max.", time: "2m ago", unread: true },
                        { title: "Payment Successful", desc: "You paid ฿350 for Dog Walking.", time: "1h ago", unread: true },
                        { title: "Reminder: Vaccine Due", desc: "Max needs his annual shot in 14 days.", time: "5h ago", unread: false },
                        { title: "Sitter Arrived", desc: "Jane started the walk.", time: "1d ago", unread: false },
                    ].map((item, i) => (
                        <div key={i} className={`p-4 flex gap-4 hover:bg-secondary/50 transition-colors cursor-pointer ${item.unread ? "bg-primary/5" : ""}`}>
                            <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${item.unread ? "bg-primary" : "bg-transparent"}`}></div>
                            <div className="flex-1">
                                <h3 className={`text-sm ${item.unread ? "font-bold" : "font-medium"}`}>{item.title}</h3>
                                <p className="text-sm text-muted-foreground mt-0.5">{item.desc}</p>
                                <p className="text-xs text-muted-foreground mt-2">{item.time}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}

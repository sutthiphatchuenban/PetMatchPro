
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Search, Calendar, MessageSquare, User } from "lucide-react";

export default function MobileNav() {
    const pathname = usePathname();

    // Don't show on public/auth pages
    if (["/", "/login", "/register", "/onboarding"].includes(pathname)) return null;

    const links = [
        { href: "/dashboard", icon: LayoutDashboard, label: "Home" },
        { href: "/sitters", icon: Search, label: "Search" },
        { href: "/bookings", icon: Calendar, label: "Bookings" },
        { href: "/chat", icon: MessageSquare, label: "Chat" },
        { href: "/profile", icon: User, label: "Profile" },
    ];

    return (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border px-6 py-2 flex justify-between items-center z-50 pb-safe shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
            {links.map(({ href, icon: Icon, label }) => {
                const isActive = pathname === href || (pathname.startsWith(href) && href !== "/dashboard");
                return (
                    <Link
                        key={href}
                        href={href}
                        className={`flex flex-col items-center gap-1 p-2 transition-all duration-300 ${isActive ? "text-primary -translate-y-1" : "text-muted-foreground hover:text-foreground"}`}
                    >
                        <Icon className={`w-6 h-6 ${isActive ? "fill-primary/20" : ""}`} />
                        <span className={`text-[10px] font-bold ${isActive ? "opacity-100" : "opacity-0 h-0 hidden"}`}>{label}</span>
                    </Link>
                )
            })}
        </div>
    );
}

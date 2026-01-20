
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function OnboardingPage() {
    return (
        <div className="min-h-screen bg-secondary flex flex-col items-center justify-center p-6 text-center">
            <div className="w-full max-w-md bg-card rounded-[2.5rem] p-8 shadow-xl flex flex-col items-center">

                <div className="w-full h-64 bg-secondary rounded-2xl mb-8 overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover" />
                </div>

                <h1 className="text-2xl font-bold mb-4">Find the Perfect Sitter</h1>
                <p className="text-muted-foreground mb-8 leading-relaxed">
                    Connect with trusted pet lovers in your area. Daily walks, house sitting, and more for your furry friends.
                </p>

                <div className="flex gap-2 mb-8">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <div className="w-2 h-2 rounded-full bg-border"></div>
                    <div className="w-2 h-2 rounded-full bg-border"></div>
                </div>

                <button className="w-full py-4 bg-primary text-primary-foreground rounded-2xl font-bold text-lg shadow-lg hover:brightness-110 transition-all flex items-center justify-center gap-2">
                    Get Started <ArrowRight className="w-5 h-5" />
                </button>

                <Link href="/login" className="mt-4 text-sm font-bold text-muted-foreground hover:text-foreground">
                    Skip for now
                </Link>
            </div>
        </div>
    );
}

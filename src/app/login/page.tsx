
import Link from "next/link";

export default function LoginPage() {
    return (
        <div className="min-h-screen bg-[#FDFBF7] flex flex-col">
            {/* Simple Navbar */}
            <nav className="w-full px-6 h-20 flex items-center justify-between border-b border-gray-100">
                <Link href="/" className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center text-lg">
                        🐾
                    </div>
                    <span className="text-lg font-bold tracking-tight">PetMatch<span className="text-primary">Pro</span></span>
                </Link>
                <div className="text-sm font-medium">
                    Don't have an account? <Link href="/register" className="text-primary hover:underline ml-1">Sign up</Link>
                </div>
            </nav>

            <div className="flex-1 flex flex-col items-center justify-center p-6">
                <div className="w-full max-w-md bg-white rounded-[2rem] p-8 shadow-xl border border-gray-100">
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-black mb-2">Welcome Back!</h1>
                        <p className="text-muted-foreground">Log in to manage your bookings</p>
                    </div>

                    <form className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-bold ml-1">Email</label>
                            <input type="email" placeholder="hello@example.com" className="w-full p-4 bg-secondary/30 rounded-xl border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none" />
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between items-center">
                                <label className="text-sm font-bold ml-1">Password</label>
                                <Link href="#" className="text-xs text-primary font-bold hover:underline">Forgot?</Link>
                            </div>
                            <input type="password" placeholder="••••••••" className="w-full p-4 bg-secondary/30 rounded-xl border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none" />
                        </div>

                        <Link href="/dashboard" className="block w-full py-4 bg-primary text-white text-center rounded-xl font-bold shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-0.5 transition-all text-lg">
                            Log In
                        </Link>
                    </form>

                    <div className="mt-8 pt-8 border-t border-gray-100">
                        <button className="w-full py-3 border border-gray-200 rounded-xl font-bold text-sm hover:bg-gray-50 flex items-center justify-center gap-2 transition-colors">
                            Continue with Google
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}


import Link from "next/link";

export default function RegisterPage() {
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
                    Already have an account? <Link href="/login" className="text-primary hover:underline ml-1">Log In</Link>
                </div>
            </nav>

            <div className="flex-1 flex flex-col items-center justify-center p-6">
                <div className="w-full max-w-md bg-white rounded-[2rem] p-8 shadow-xl border border-gray-100">
                    <div className="text-center mb-8">
                        <h1 className="text-2xl font-black mb-2">Create Account</h1>
                        <p className="text-muted-foreground">Join our community of pet lovers</p>
                    </div>

                    <form className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-bold ml-1">First Name</label>
                                <input type="text" placeholder="John" className="w-full p-4 bg-secondary/30 rounded-xl border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold ml-1">Last Name</label>
                                <input type="text" placeholder="Doe" className="w-full p-4 bg-secondary/30 rounded-xl border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none" />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold ml-1">Email</label>
                            <input type="email" placeholder="hello@example.com" className="w-full p-4 bg-secondary/30 rounded-xl border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none" />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold ml-1">Password</label>
                            <input type="password" placeholder="••••••••" className="w-full p-4 bg-secondary/30 rounded-xl border-transparent focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none" />
                        </div>

                        <div className="pt-2">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="w-5 h-5 rounded-md accent-primary" />
                                <span className="text-sm text-muted-foreground">I want to be a <span className="font-bold text-primary">Pet Sitter</span></span>
                            </label>
                        </div>

                        <Link href="/dashboard" className="block w-full py-4 bg-primary text-white text-center rounded-xl font-bold shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-0.5 transition-all text-lg">
                            Sign Up
                        </Link>
                    </form>

                    <p className="mt-6 text-center text-xs text-muted-foreground px-8 leading-relaxed">
                        By joining, you agree to our Terms of Service and Privacy Policy.
                    </p>
                </div>
            </div>
        </div>
    );
}

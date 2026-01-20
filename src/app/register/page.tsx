
import Link from "next/link";
import { Mail, Lock, User, Phone, ArrowRight, Github, PawPrint } from "lucide-react";

export default function RegisterPage() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-secondary/30 p-4 py-8">
            <div className="w-full max-w-lg bg-card rounded-[2rem] shadow-xl shadow-primary/5 border border-border overflow-hidden">
                <div className="p-8 md:p-10">

                    <div className="flex justify-center mb-6">
                        <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary">
                            <PawPrint className="w-6 h-6" />
                        </div>
                    </div>

                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold text-foreground mb-2">
                            Create Account
                        </h1>
                        <p className="text-muted-foreground">
                            Join our community of pet lovers today
                        </p>
                    </div>

                    <form className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-foreground ml-1">Full Name</label>
                                <div className="relative">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                    <input
                                        type="text"
                                        placeholder="John Doe"
                                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-muted-foreground/50"
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-foreground ml-1">Phone</label>
                                <div className="relative">
                                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                    <input
                                        type="tel"
                                        placeholder="081-234-5678"
                                        className="w-full pl-12 pr-4 py-3 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-muted-foreground/50"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground ml-1">Email</label>
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                <input
                                    type="email"
                                    placeholder="name@example.com"
                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-muted-foreground/50"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground ml-1">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                                <input
                                    type="password"
                                    placeholder="Create a password"
                                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-input bg-background focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all placeholder:text-muted-foreground/50"
                                />
                            </div>
                        </div>

                        <div className="space-y-2 pt-2">
                            <label className="text-sm font-medium text-foreground ml-1">I want to apply as:</label>
                            <div className="grid grid-cols-2 gap-4">
                                <label className="cursor-pointer">
                                    <input type="radio" name="role" className="peer sr-only" defaultChecked />
                                    <div className="rounded-xl border-2 border-border peer-checked:border-primary peer-checked:bg-primary/5 p-4 text-center transition-all hover:bg-secondary">
                                        <div className="font-bold text-foreground">Pet Owner</div>
                                        <div className="text-xs text-muted-foreground mt-1">I need a sitter</div>
                                    </div>
                                </label>
                                <label className="cursor-pointer">
                                    <input type="radio" name="role" className="peer sr-only" />
                                    <div className="rounded-xl border-2 border-border peer-checked:border-primary peer-checked:bg-primary/5 p-4 text-center transition-all hover:bg-secondary">
                                        <div className="font-bold text-foreground">Pet Sitter</div>
                                        <div className="text-xs text-muted-foreground mt-1">I offer services</div>
                                    </div>
                                </label>
                            </div>
                        </div>

                        <button className="w-full py-3.5 bg-primary hover:bg-primary/90 text-primary-foreground rounded-xl font-bold transition-all shadow-lg shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 flex items-center justify-center gap-2 group mt-4">
                            Create Account
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <div className="my-8 relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-border"></div>
                        </div>
                        <div className="relative flex justify-center text-xs uppercase font-bold tracking-widest">
                            <span className="bg-card px-4 text-muted-foreground">Or sign up with</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <button className="flex items-center justify-center padding-2 py-3 border border-border rounded-xl hover:bg-secondary transition-colors font-medium text-sm text-foreground">
                            <Github className="w-5 h-5 mr-2" />
                            GitHub
                        </button>
                        <button className="flex items-center justify-center padding-2 py-3 border border-border rounded-xl hover:bg-secondary transition-colors font-medium text-sm text-foreground">
                            <span className="w-5 h-5 mr-2 flex items-center justify-center font-bold text-lg">G</span>
                            Google
                        </button>
                    </div>
                </div>

                <div className="p-6 bg-secondary/50 border-t border-border text-center">
                    <p className="text-sm text-muted-foreground">
                        Already have an account?{" "}
                        <Link href="/login" className="font-bold text-primary hover:underline">
                            Sign in
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

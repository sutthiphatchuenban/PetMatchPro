
import Link from "next/link";
import { ArrowLeft, Search, Mic, Send, Image as ImageIcon } from "lucide-react";

export default function ChatDetailPage({ params }: { params: { id: string } }) {
    return (
        <div className="h-screen bg-background flex flex-col">
            <header className="h-16 px-4 border-b border-border flex items-center justify-between bg-card shrink-0">
                <div className="flex items-center gap-3">
                    <Link href="/chat" className="md:hidden p-2 -ml-2 hover:bg-secondary rounded-full">
                        <ArrowLeft className="w-5 h-5" />
                    </Link>
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-border">
                        <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=100&auto=format&fit=crop" alt="Jane" className="w-full h-full object-cover" />
                    </div>
                    <div>
                        <h2 className="font-bold text-sm">Jane Doe</h2>
                        <p className="text-xs text-green-600 font-medium">Online now</p>
                    </div>
                </div>
            </header>

            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-secondary/10">
                {/* Mock Chat Content for Individual Page - Same as main chat but focused */}
                <div className="flex justify-center">
                    <span className="text-xs text-muted-foreground bg-secondary px-3 py-1 rounded-full">Today, Oct 24</span>
                </div>

                <div className="flex gap-3 max-w-[85%]">
                    <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 mt-auto">
                        <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=100&auto=format&fit=crop" alt="Jane" className="w-full h-full object-cover" />
                    </div>
                    <div className="bg-white border border-border p-3 rounded-2xl rounded-bl-sm shadow-sm">
                        <p className="text-sm">Hi! Just arrived at your place. Max is so happy to see me! 🐶</p>
                        <span className="text-[10px] text-muted-foreground mt-1 block">10:30 AM</span>
                    </div>
                </div>

                <div className="flex gap-3 max-w-[85%] ml-auto flex-row-reverse">
                    <div className="bg-primary text-primary-foreground p-3 rounded-2xl rounded-br-sm shadow-md">
                        <p className="text-sm">That&apos;s great! Feel free to give him the treats on the counter.</p>
                        <span className="text-[10px] text-primary-foreground/70 mt-1 block text-right">10:32 AM</span>
                    </div>
                </div>
            </div>

            <div className="p-4 bg-card border-t border-border shrink-0 pb-safe">
                <div className="flex items-center gap-2">
                    <button className="p-2 text-muted-foreground hover:bg-secondary rounded-full transition-colors">
                        <ImageIcon className="w-5 h-5" />
                    </button>
                    <div className="flex-1 relative">
                        <input
                            type="text"
                            placeholder="Type a message..."
                            className="w-full pl-4 pr-10 py-3 rounded-full bg-secondary/50 border-none outline-none focus:ring-2 focus:ring-primary/20"
                        />
                        <Mic className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground cursor-pointer" />
                    </div>
                    <button className="p-3 bg-primary text-primary-foreground rounded-full hover:opacity-90 transition-opacity shadow-lg shadow-primary/20">
                        <Send className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}

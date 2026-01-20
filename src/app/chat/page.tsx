
import Link from "next/link";
import { Search, MoreVertical, Send, Image as ImageIcon, Mic } from "lucide-react";

export default function ChatPage() {
    return (
        <div className="h-screen bg-background flex flex-col md:flex-row overflow-hidden">
            {/* Chat List (Sidebar on desktop, full on mobile) */}
            <div className="w-full md:w-80 border-r border-border flex flex-col h-full">
                <div className="p-4 border-b border-border">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search messages..."
                            className="w-full pl-9 pr-4 py-2 rounded-xl bg-secondary text-sm outline-none focus:ring-2 focus:ring-primary/20"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                    {[1, 2, 3].map((i) => (
                        <Link href={`/chat/${i}`} key={i} className={`flex items-center gap-3 p-4 hover:bg-secondary/50 transition-colors border-b border-border/50 ${i === 1 ? "bg-secondary/30" : ""}`}>
                            <div className="w-12 h-12 rounded-full shrink-0 relative overflow-hidden">
                                <img
                                    src={`https://images.unsplash.com/photo-${["1580489944761-15a19d654956", "1535713875002-d1d0cf377fde", "1527980965255-d3b416303d12"][i - 1]}?q=80&w=100&auto=format&fit=crop`}
                                    alt="Avatar"
                                    className="w-full h-full object-cover"
                                />
                                {i === 1 && <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background z-10"></div>}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-sm truncate">Jane Doe</h3>
                                    <span className="text-xs text-muted-foreground">10:42 AM</span>
                                </div>
                                <p className="text-sm text-muted-foreground truncate">
                                    {i === 1 ? "Max just finished his treat! 🦴" : "See you tomorrow!"}
                                </p>
                            </div>
                            {i === 1 && <div className="w-5 h-5 bg-primary text-primary-foreground rounded-full text-xs flex items-center justify-center font-bold">1</div>}
                        </Link>
                    ))}
                </div>
            </div>

            {/* Chat Window (Hidden on mobile list view usually, but we'll show a placeholder or the active chat) */}
            <div className="hidden md:flex flex-1 flex-col h-full bg-secondary/10">
                <div className="h-16 px-6 border-b border-border flex items-center justify-between bg-card">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full overflow-hidden border border-border">
                            <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=100&auto=format&fit=crop" alt="Jane" className="w-full h-full object-cover" />
                        </div>
                        <div>
                            <h2 className="font-bold">Jane Doe</h2>
                            <p className="text-xs text-green-600 font-medium">Online now</p>
                        </div>
                    </div>
                    <button><MoreVertical className="w-5 h-5 text-muted-foreground" /></button>
                </div>

                <div className="flex-1 p-6 overflow-y-auto space-y-4">
                    <div className="flex justify-center">
                        <span className="text-xs text-muted-foreground bg-secondary px-3 py-1 rounded-full">Today, Oct 24</span>
                    </div>


                    <div className="flex gap-3 max-w-[80%]">
                        <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 mt-auto">
                            <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=100&auto=format&fit=crop" alt="Jane" className="w-full h-full object-cover" />
                        </div>
                        <div className="bg-white border border-border p-3 rounded-2xl rounded-bl-sm shadow-sm">
                            <p className="text-sm">Hi! Just arrived at your place. Max is so happy to see me! 🐶</p>
                            <span className="text-[10px] text-muted-foreground mt-1 block">10:30 AM</span>
                        </div>
                    </div>

                    <div className="flex gap-3 max-w-[80%] ml-auto flex-row-reverse">
                        <div className="bg-primary text-primary-foreground p-3 rounded-2xl rounded-br-sm shadow-md">
                            <p className="text-sm">That&apos;s great! Feel free to give him the treats on the counter.</p>
                            <span className="text-[10px] text-primary-foreground/70 mt-1 block text-right">10:32 AM</span>
                        </div>
                    </div>

                    <div className="flex gap-3 max-w-[80%]">
                        <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 mt-auto">
                            <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=100&auto=format&fit=crop" alt="Jane" className="w-full h-full object-cover" />
                        </div>
                        <div className="bg-white border border-border p-3 rounded-2xl rounded-bl-sm shadow-sm">
                            <p className="text-sm">Done! He loved them. We are heading out for the walk now.</p>
                            {/* Mock Image Attachment */}
                            <div className="mt-2 w-48 h-32 bg-zinc-100 rounded-lg overflow-hidden relative group cursor-pointer">
                                <img src="https://images.unsplash.com/photo-1552053831-71594a27632d?q=80&w=400&auto=format&fit=crop" className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                            </div>
                            <span className="text-[10px] text-muted-foreground mt-1 block">10:35 AM</span>
                        </div>
                    </div>
                </div>

                <div className="p-4 bg-card border-t border-border">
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
        </div>
    );
}

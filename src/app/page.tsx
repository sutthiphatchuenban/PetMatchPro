
import Link from "next/link";
import { Search, Shield, Heart, MapPin, Star, CheckCircle, ArrowRight, Play } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FDFBF7] text-foreground overflow-x-hidden selection:bg-primary selection:text-white">

      {/* Navbar - Glass Effect */}
      <nav className="fixed top-0 w-full z-50 bg-[#FDFBF7]/80 backdrop-blur-lg border-b border-black/5">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary text-white rounded-xl flex items-center justify-center text-2xl animate-bounce-slow">
              🐾
            </div>
            <span className="text-xl font-bold tracking-tight">PetMatch<span className="text-primary">Pro</span></span>
          </div>
          <div className="hidden md:flex items-center gap-8 font-medium text-sm text-foreground/80">
            <Link href="/sitters" className="hover:text-primary transition-colors">Find a Sitter</Link>
            <Link href="/register" className="hover:text-primary transition-colors">Become a Sitter</Link>
            <Link href="#about" className="hover:text-primary transition-colors">About Us</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login" className="hidden md:block font-bold hover:text-primary transition-colors">Log In</Link>
            <Link href="/register" className="px-6 py-2.5 bg-primary text-white rounded-full font-bold shadow-lg shadow-primary/30 hover:shadow-xl hover:-translate-y-0.5 transition-all">
              Sign Up
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section - Asymmetrical & Dynamic */}
      <section className="relative pt-16 pb-10 lg:pt-20 lg:pb-16 px-6">
        {/* Decorative Background Blob */}
        <div className="absolute top-0 right-0 w-[50rem] h-[50rem] bg-orange-200/40 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 -z-10"></div>
        <div className="absolute bottom-0 left-0 w-[40rem] h-[40rem] bg-blue-100/40 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/4 -z-10"></div>

        <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-border rounded-full shadow-sm animate-fade-in-up">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="text-xs font-bold tracking-wide uppercase text-green-700">#1 Trusted Pet Care Platform</span>
            </div>

            <h1 className="text-5xl lg:text-7xl font-black leading-[1.1] tracking-tight">
              We treat your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-500">family</span> like <br />
              <span className="relative">
                our own.
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary opacity-30" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h1>

            <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
              Book trusted local pet sitters, dog walkers, and pet lovers who will treat your pets like royalty. Real-time GPS tracking included.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/sitters" className="px-8 py-4 bg-primary text-white text-lg font-bold rounded-2xl shadow-xl shadow-primary/20 hover:shadow-2xl hover:-translate-y-1 transition-all flex items-center justify-center gap-2 group">
                Find a Sitter <Search className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </Link>
              <Link href="/onboarding" className="px-8 py-4 bg-white text-foreground border border-border text-lg font-bold rounded-2xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
                <Play className="w-5 h-5 fill-foreground" /> How it Works
              </Link>
            </div>

            <div className="flex items-center gap-4 pt-4">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-white overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <div className="flex text-yellow-500 mb-1">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                </div>
                <p className="font-bold">Loved by 10,000+ pets</p>
              </div>
            </div>
          </div>

          <div className="relative h-[600px] hidden lg:block">
            {/* Main Image Composition */}
            <div className="absolute right-0 top-0 w-[400px] h-[550px] bg-secondary rounded-[3rem] overflow-hidden rotate-3 shadow-2xl z-10 hover:rotate-0 transition-transform duration-500">
              <img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=800&auto=format&fit=crop" className="w-full h-full object-cover" />
            </div>

            {/* Floating Card 1 - GPS */}
            <div className="absolute top-10 right-[350px] bg-white p-4 rounded-2xl shadow-xl z-20 animate-float">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-muted-foreground">Live Tracking</p>
                  <p className="font-bold">Max is on a walk!</p>
                </div>
              </div>
            </div>

            {/* Floating Card 2 - Sitter */}
            <div className="absolute bottom-20 -right-10 bg-white p-4 rounded-2xl shadow-xl z-20 animate-float-delayed">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=100&auto=format&fit=crop" className="w-full h-full object-cover" />
                </div>
                <div>
                  <p className="font-bold">Jane Doe</p>
                  <p className="text-xs text-orange-500 font-bold">★ 5.0 (124 reviews)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Service Categories - Bento Grid Style */}
      <section className="py-24 px-6 relative">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">Every Service for Every Pet</h2>
            <p className="text-muted-foreground text-lg">Choose the perfect care for your furry friend.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Large Card */}
            <div className="md:col-span-2 bg-card rounded-[2.5rem] p-8 border border-border relative overflow-hidden group hover:shadow-2xl transition-all duration-300">
              <div className="relative z-10 max-w-md">
                <div className="w-14 h-14 bg-orange-100 rounded-2xl flex items-center justify-center text-orange-600 mb-6 group-hover:scale-110 transition-transform">
                  <MapPin className="w-7 h-7" />
                </div>
                <h3 className="text-3xl font-bold mb-2">Dog Walking</h3>
                <p className="text-muted-foreground mb-6">Your dog gets a walk around your neighborhood. Perfect for busy days and energetic pups. Includes GPS map.</p>
                <Link href="/sitters?service=walking" className="inline-flex items-center font-bold text-primary hover:gap-2 transition-all">
                  Book a Walk <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
              <img src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?q=80&w=600&auto=format&fit=crop" className="absolute right-0 bottom-0 w-64 h-64 object-cover rounded-tl-[2.5rem] translate-y-4 translate-x-4 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform duration-500" />
            </div>

            {/* Tall Card */}
            <div className="md:row-span-2 bg-primary text-primary-foreground rounded-[2.5rem] p-8 relative overflow-hidden group hover:shadow-xl transition-all">
              <div className="relative z-10">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6">
                  <Heart className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-3xl font-bold mb-2">House Sitting</h3>
                <p className="text-white/80 mb-6">Overnight pet care in your home.</p>
              </div>
              <img src="https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?q=80&w=600&auto=format&fit=crop" className="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay group-hover:scale-110 transition-transform duration-700" />
            </div>

            {/* Standard Card */}
            <div className="bg-card rounded-[2.5rem] p-8 border border-border group hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600 mb-6 group-hover:rotate-12 transition-transform">
                <Shield className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Drop-in Visits</h3>
              <p className="text-muted-foreground">Quick visits for food and potty breaks.</p>
            </div>

            {/* Standard Card */}
            <div className="bg-card rounded-[2.5rem] p-8 border border-border group hover:shadow-xl transition-all">
              <div className="w-14 h-14 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600 mb-6 group-hover:rotate-12 transition-transform">
                <Search className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Pet Grooming</h3>
              <p className="text-muted-foreground">Spa days for your beloved pets.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Sitters - Horizontal Scroll with Snap */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-4xl font-black mb-2">Top Rated Sitters</h2>
              <p className="text-muted-foreground">Verified experts near you.</p>
            </div>
            <Link href="/sitters" className="text-primary font-bold hover:underline">View All</Link>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-8 snap-x snap-mandatory hide-scrollbar">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="min-w-[300px] snap-center bg-card rounded-[2rem] border border-gray-100 overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
                <div className="h-48 overflow-hidden relative">
                  <img
                    src={`https://images.unsplash.com/photo-${["1580489944761-15a19d654956", "1535713875002-d1d0cf377fde", "1527980965255-d3b416303d12"][i % 3]}?q=80&w=400&auto=format&fit=crop`}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-2 py-1 rounded-lg text-xs font-bold shadow-sm">
                    ฿350/hr
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-xl mb-1">Jane Doe</h3>
                  <p className="text-sm text-muted-foreground mb-3 flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> Sukhumvit, Bangkok
                  </p>
                  <div className="flex items-center gap-2 mb-4">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="font-bold text-sm">4.9</span>
                    <span className="text-muted-foreground text-sm">(124 reviews)</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <span className="bg-secondary px-3 py-1 rounded-full text-xs font-bold text-foreground/80">Dog Walking</span>
                    <span className="bg-secondary px-3 py-1 rounded-full text-xs font-bold text-foreground/80">Sitting</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Banner */}
      <section className="py-24 px-6 bg-[#1a1a1a] text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2"></div>

        <div className="container mx-auto relative z-10 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-8 backdrop-blur-md">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-4xl font-black mb-6">Safety is our First Priority</h2>
            <ul className="space-y-6">
              {[
                "Every sitter passes a comprehensive background check.",
                "Premium insurance coverage for every booking.",
                "24/7 Support and Vet helplines.",
                "Real-time GPS tracking for all walks."
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <div className="mt-1 w-6 h-6 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center shrink-0">
                    <CheckCircle className="w-4 h-4" />
                  </div>
                  <span className="text-lg opacity-90">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <img src="https://images.unsplash.com/photo-1544376798-89aa6b82c6cd?q=80&w=1000&auto=format&fit=crop" className="rounded-[2.5rem] shadow-2xl skew-y-3 hover:skew-y-0 transition-transform duration-700 w-full object-cover h-[500px]" alt="Safety First" />
          </div>
        </div>
      </section>

      {/* Modern footer */}
      <footer className="bg-white border-t border-gray-100 pt-20 pb-12 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-2 mb-6">
                <div className="w-8 h-8 bg-primary text-white rounded-lg flex items-center justify-center text-lg">🐾</div>
                <span className="text-lg font-bold">PetMatchPro</span>
              </div>
              <p className="text-muted-foreground leading-relaxed">
                Connecting pet parents with verified, loving sitters in their neighborhood.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-6">Company</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><Link href="#" className="hover:text-primary">About Us</Link></li>
                <li><Link href="#" className="hover:text-primary">Careers</Link></li>
                <li><Link href="#" className="hover:text-primary">Blog</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">Services</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><Link href="#" className="hover:text-primary">Dog Walking</Link></li>
                <li><Link href="#" className="hover:text-primary">Pet Sitting</Link></li>
                <li><Link href="#" className="hover:text-primary">Grooming</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-6">Support</h4>
              <ul className="space-y-4 text-muted-foreground">
                <li><Link href="#" className="hover:text-primary">Help Center</Link></li>
                <li><Link href="#" className="hover:text-primary">Safety</Link></li>
                <li><Link href="#" className="hover:text-primary">Terms & Privacy</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© 2024 PetMatchPro. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-foreground">Privacy Policy</Link>
              <Link href="#" className="hover:text-foreground">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

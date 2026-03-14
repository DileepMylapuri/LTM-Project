import { Link } from 'react-router-dom'
import { GiDiamondRing } from 'react-icons/gi'
import { FiLock, FiFolder, FiHeart, FiArrowRight, FiCheck } from 'react-icons/fi'
import WeddingQuote from '../components/WeddingQuote'

const FEATURES = [
    {
        icon: '🔒', title: 'Bank-Level Security',
        desc: 'Your precious memories are encrypted and protected with JWT authentication, keeping them safe forever.',
        color: 'from-rose-50 to-rose-100'
    },
    {
        icon: '📁', title: 'Smart Albums',
        desc: 'Organize photos by ceremony, reception, family, friends and more. Every category, perfectly curated.',
        color: 'from-amber-50 to-amber-100'
    },
    {
        icon: '💌', title: 'Relive Together',
        desc: 'Share your gallery with family and friends. Revisit your most beautiful memories anytime.',
        color: 'from-emerald-50 to-emerald-100'
    },
]

const STEPS = [
    { num: '01', title: 'Create your account', desc: 'Sign up in seconds. Tell us about your special day.' },
    { num: '02', title: 'Build your albums', desc: 'Create category-based galleries for every precious moment.' },
    { num: '03', title: 'Upload & Relive', desc: 'Upload photos and videos, then revisit your memories forever.' },
]

const TESTIMONIALS = [
    { names: 'Priya & Rahul', date: 'February 14, 2024', quote: 'Lifetime Memory made organizing our 600+ wedding photos so easy. The gallery looks absolutely stunning!', rating: 5 },
    { names: 'Ananya & Karthik', date: 'December 12, 2023', quote: 'We love how we can share our wedding albums with family who couldn\'t attend. Beautiful platform!', rating: 5 },
    { names: 'Meera & Dev', date: 'January 28, 2024', quote: 'From engagement to honeymoon, every memory is organized perfectly. Couldn\'t be happier!', rating: 5 },
]

export default function LandingPage() {
    return (
        <div className="min-h-screen bg-cream-50 font-sans">

            {/* ── Navbar ── */}
            <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-rose-100 shadow-soft">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <GiDiamondRing className="text-rose-800 text-2xl" />
                        <span className="font-serif text-xl text-rose-900 font-semibold">Lifetime Memory</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Link to="/login" className="text-sm font-sans font-medium text-gray-600 hover:text-rose-800 transition-colors px-3 py-2">
                            Sign In
                        </Link>
                        <Link to="/register" className="btn-primary text-sm py-2">
                            Get Started Free
                        </Link>
                    </div>
                </div>
            </nav>

            {/* ── Hero ── */}
            <section className="relative overflow-hidden">
                {/* Background */}
                <div className="absolute inset-0 bg-gradient-to-br from-rose-900 via-rose-800 to-rose-950">
                    <div className="absolute inset-0 opacity-10"
                        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")" }} />
                </div>

                {/* Floating rings */}
                <div className="absolute top-10 left-10 text-6xl opacity-20 animate-float" style={{ animationDelay: '0s' }}>💍</div>
                <div className="absolute top-1/4 right-16 text-5xl opacity-15 animate-float" style={{ animationDelay: '1.5s' }}>🌸</div>
                <div className="absolute bottom-16 left-1/4 text-4xl opacity-20 animate-float" style={{ animationDelay: '0.8s' }}>💕</div>
                <div className="absolute bottom-10 right-1/3 text-5xl opacity-15 animate-float" style={{ animationDelay: '2.2s' }}>🥂</div>

                <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-28 text-center">
                    <div className="inline-flex items-center gap-2 bg-white/10 text-rose-200 text-xs font-sans font-semibold px-4 py-2 rounded-full mb-8 border border-white/20 backdrop-blur-sm">
                        <FiHeart size={12} /> Preserve Your Love Story Forever
                    </div>
                    <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-white font-bold leading-tight mb-6">
                        Your Love Story,
                        <br />
                        <span className="text-gold-300 font-cursive italic font-normal">Preserved Forever</span>
                    </h1>
                    <p className="font-sans text-lg text-rose-100 max-w-xl mx-auto mb-10 leading-relaxed">
                        Securely store, beautifully organize, and forever relive your wedding photos and videos in stunning category-based galleries.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link to="/register"
                            className="inline-flex items-center justify-center gap-2 bg-white text-rose-900 font-sans font-semibold px-8 py-4 rounded-xl hover:bg-cream-100 transition-all duration-200 shadow-xl text-base hover:-translate-y-0.5">
                            Start Your Memory Journey <FiArrowRight size={18} />
                        </Link>
                        <Link to="/login"
                            className="inline-flex items-center justify-center gap-2 border-2 border-white/40 text-white font-sans font-medium px-8 py-4 rounded-xl hover:bg-white/10 transition-all duration-200 text-base">
                            Already have an account?
                        </Link>
                    </div>

                    {/* Trust badges */}
                    <div className="flex items-center justify-center gap-6 mt-10 flex-wrap">
                        {['Secure & Private', 'Unlimited Uploads', 'Always Accessible'].map(b => (
                            <div key={b} className="flex items-center gap-1.5 text-rose-200 text-sm font-sans">
                                <FiCheck size={14} className="text-gold-300" /> {b}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Features ── */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <p className="font-sans text-sm font-semibold text-rose-700 uppercase tracking-widest mb-3">Why Couples Love Us</p>
                    <h2 className="section-title">Everything You Need to Preserve Memories</h2>
                </div>
                <div className="grid md:grid-cols-3 gap-8">
                    {FEATURES.map(({ icon, title, desc, color }) => (
                        <div key={title} className={`card p-8 bg-gradient-to-br ${color} border-0 hover:shadow-card transition-all duration-300 hover:-translate-y-1`}>
                            <div className="text-5xl mb-5">{icon}</div>
                            <h3 className="font-serif text-2xl font-semibold text-gray-800 mb-3">{title}</h3>
                            <p className="font-sans text-sm text-gray-600 leading-relaxed">{desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Quote ── */}
            <section className="bg-gradient-to-br from-rose-50 to-cream-200 py-20 px-4">
                <WeddingQuote />
            </section>

            {/* ── How It Works ── */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
                <div className="text-center mb-16">
                    <p className="font-sans text-sm font-semibold text-rose-700 uppercase tracking-widest mb-3">Simple & Beautiful</p>
                    <h2 className="section-title">How It Works</h2>
                </div>
                <div className="grid md:grid-cols-3 gap-10">
                    {STEPS.map(({ num, title, desc }) => (
                        <div key={num} className="text-center group">
                            <div className="w-16 h-16 rounded-2xl bg-rose-800 text-white font-serif text-2xl font-bold flex items-center justify-center mx-auto mb-5 shadow-rose group-hover:scale-110 transition-transform duration-300">
                                {num}
                            </div>
                            <h3 className="font-serif text-xl font-semibold text-gray-800 mb-2">{title}</h3>
                            <p className="font-sans text-sm text-gray-500 leading-relaxed">{desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Testimonials ── */}
            <section className="bg-cream-100 py-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <p className="font-sans text-sm font-semibold text-rose-700 uppercase tracking-widest mb-3">Happy Couples</p>
                        <h2 className="section-title">Love From Our Users</h2>
                    </div>
                    <div className="grid md:grid-cols-3 gap-6">
                        {TESTIMONIALS.map(({ names, date, quote, rating }) => (
                            <div key={names} className="card p-6 hover:shadow-card transition-all duration-300 hover:-translate-y-1">
                                <div className="flex mb-3">
                                    {'⭐'.repeat(rating)}
                                </div>
                                <p className="font-sans text-sm text-gray-600 leading-relaxed italic mb-5">"{quote}"</p>
                                <div className="border-t border-gray-100 pt-4">
                                    <p className="font-serif font-semibold text-gray-800">{names}</p>
                                    <p className="font-sans text-xs text-gray-400 mt-0.5">Wedding • {date}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA Banner ── */}
            <section className="bg-rose-900 py-20 px-4 text-center">
                <h2 className="font-serif text-4xl text-white font-bold mb-4">Start Preserving Your Memories Today</h2>
                <p className="font-sans text-rose-200 mb-8 text-base max-w-xl mx-auto">Join thousands of couples who trust Lifetime Memory to keep their love story safe forever.</p>
                <Link to="/register"
                    className="inline-flex items-center gap-2 bg-white text-rose-900 font-sans font-semibold px-10 py-4 rounded-xl hover:bg-cream-50 transition-all duration-200 shadow-xl text-base hover:-translate-y-0.5">
                    Create Your Free Account <FiArrowRight size={18} />
                </Link>
            </section>

            {/* ── Footer ── */}
            <footer className="bg-rose-950 text-rose-300 py-10 px-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-3">
                    <GiDiamondRing className="text-rose-400 text-xl" />
                    <span className="font-serif text-lg text-white font-semibold">Lifetime Memory</span>
                </div>
                <p className="font-sans text-xs text-rose-400 mb-4">Preserving love stories, one memory at a time.</p>
                <div className="flex items-center justify-center gap-6 mb-4">
                    {[{ to: '/login', l: 'Login' }, { to: '/register', l: 'Register' }].map(({ to, l }) => (
                        <Link key={to} to={to} className="font-sans text-xs text-rose-400 hover:text-white transition-colors">{l}</Link>
                    ))}
                </div>
                <p className="font-sans text-xs text-rose-600">© {new Date().getFullYear()} Lifetime Memory. Made with 💍 for couples.</p>
            </footer>
        </div>
    )
}
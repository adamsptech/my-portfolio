import { useState } from 'react';
import {
    Mail,
    Phone,
    MapPin,
    Send,
    Loader2,
    CheckCircle2,
    AlertCircle,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/personal';

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('idle'); // idle | sending | success | error

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');

        try {
            const res = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    access_key: '76a9bb70-3bd4-44ee-9cf8-feae6c8f5411',
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                    from_name: 'Portfolio Contact Form',
                    subject: `New message from ${formData.name}`,
                }),
            });

            if (res.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
                setTimeout(() => setStatus('idle'), 5000);
            } else {
                setStatus('error');
                setTimeout(() => setStatus('idle'), 5000);
            }
        } catch {
            setStatus('error');
            setTimeout(() => setStatus('idle'), 5000);
        }
    };

    return (
        <section id="contact" tabIndex={-1} className="bg-cream py-24 md:py-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto mb-14 reveal-on-scroll">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-accent mb-2">
                        Get In Touch
                    </p>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-charcoal mb-4">
                        Let&apos;s Work Together
                    </h2>
                    <p className="text-ink-muted text-sm sm:text-base leading-relaxed">
                        Have an engineering role, automation challenge, or project idea? Send a message and I will respond promptly.
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
                    {/* Left Dark Contact Info Card */}
                    <div className="lg:col-span-5 bg-charcoal text-cream rounded-3xl p-8 sm:p-10 flex flex-col justify-between reveal-on-scroll">
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-stone-200 mb-6">
                                <span className="w-2 h-2 rounded-full bg-green-400" aria-hidden="true" />
                                {PERSONAL_INFO.availability}
                            </div>

                            <h3 className="text-2xl sm:text-3xl font-extrabold mb-3">
                                Direct Contact
                            </h3>
                            <p className="text-sm text-stone-400 leading-relaxed mb-8">
                                Open to on-site, hybrid, or remote collaborations across Indonesia and international remote teams.
                            </p>

                            <ul className="space-y-5">
                                <li>
                                    <a
                                        href={`mailto:${PERSONAL_INFO.email}`}
                                        className="flex items-center gap-4 group"
                                    >
                                        <span className="w-11 h-11 rounded-xl bg-white/10 text-accent flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-white transition-colors">
                                            <Mail className="w-5 h-5" aria-hidden="true" />
                                        </span>
                                        <span>
                                            <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-stone-500">
                                                Email
                                            </span>
                                            <span className="text-sm font-semibold text-cream group-hover:text-accent transition-colors">
                                                {PERSONAL_INFO.email}
                                            </span>
                                        </span>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={`tel:${PERSONAL_INFO.phoneHref}`}
                                        className="flex items-center gap-4 group"
                                    >
                                        <span className="w-11 h-11 rounded-xl bg-white/10 text-accent flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-white transition-colors">
                                            <Phone className="w-5 h-5" aria-hidden="true" />
                                        </span>
                                        <span>
                                            <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-stone-500">
                                                Phone / WhatsApp
                                            </span>
                                            <span className="text-sm font-semibold text-cream group-hover:text-accent transition-colors">
                                                {PERSONAL_INFO.phone}
                                            </span>
                                        </span>
                                    </a>
                                </li>
                                <li className="flex items-center gap-4">
                                    <span className="w-11 h-11 rounded-xl bg-white/10 text-accent flex items-center justify-center shrink-0">
                                        <MapPin className="w-5 h-5" aria-hidden="true" />
                                    </span>
                                    <span>
                                        <span className="block text-[11px] font-bold uppercase tracking-[0.14em] text-stone-500">
                                            Location
                                        </span>
                                        <span className="text-sm font-semibold text-cream">
                                            {PERSONAL_INFO.location}
                                        </span>
                                    </span>
                                </li>
                            </ul>
                        </div>

                        <div className="pt-8 mt-8 border-t border-white/10 flex flex-wrap gap-3 text-xs font-bold uppercase tracking-[0.12em]">
                            <a
                                href={PERSONAL_INFO.links.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 py-2 rounded-full border border-white/15 text-stone-300 hover:border-accent hover:text-accent transition-colors"
                            >
                                LinkedIn
                            </a>
                            <a
                                href={PERSONAL_INFO.links.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 py-2 rounded-full border border-white/15 text-stone-300 hover:border-accent hover:text-accent transition-colors"
                            >
                                GitHub
                            </a>
                            <a
                                href={PERSONAL_INFO.links.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="px-4 py-2 rounded-full border border-white/15 text-stone-300 hover:border-accent hover:text-accent transition-colors"
                            >
                                Instagram
                            </a>
                        </div>
                    </div>

                    {/* Right White Form Card */}
                    <form
                        onSubmit={handleSubmit}
                        className="lg:col-span-7 bg-white rounded-3xl border border-cream-border p-8 sm:p-10 shadow-[0_6px_28px_rgba(24,24,24,0.04)] flex flex-col justify-between reveal-on-scroll anim-delay-100"
                    >
                        <div className="space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label
                                        htmlFor="contact-name"
                                        className="block text-xs font-bold uppercase tracking-[0.12em] text-charcoal mb-2"
                                    >
                                        Name
                                    </label>
                                    <input
                                        id="contact-name"
                                        name="name"
                                        type="text"
                                        required
                                        autoComplete="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        placeholder="Your name"
                                        className="w-full px-4 py-3 rounded-xl bg-cream border border-cream-border text-charcoal text-sm placeholder:text-stone-400 focus:border-accent focus:bg-white transition-colors outline-none"
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="contact-email"
                                        className="block text-xs font-bold uppercase tracking-[0.12em] text-charcoal mb-2"
                                    >
                                        Email
                                    </label>
                                    <input
                                        id="contact-email"
                                        name="email"
                                        type="email"
                                        required
                                        autoComplete="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="you@company.com"
                                        className="w-full px-4 py-3 rounded-xl bg-cream border border-cream-border text-charcoal text-sm placeholder:text-stone-400 focus:border-accent focus:bg-white transition-colors outline-none"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="contact-message"
                                    className="block text-xs font-bold uppercase tracking-[0.12em] text-charcoal mb-2"
                                >
                                    Message
                                </label>
                                <textarea
                                    id="contact-message"
                                    name="message"
                                    rows={6}
                                    required
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell me about the role, project, or automation challenge..."
                                    className="w-full px-4 py-3 rounded-xl bg-cream border border-cream-border text-charcoal text-sm placeholder:text-stone-400 focus:border-accent focus:bg-white transition-colors outline-none resize-none"
                                />
                            </div>
                        </div>

                        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-sm bg-accent hover:bg-accent-hover text-white text-xs font-bold uppercase tracking-[0.12em] shadow-sm transition-colors duration-200 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
                            >
                                {status === 'sending' ? (
                                    <>
                                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                                        Sending...
                                    </>
                                ) : (
                                    <>
                                        <Send className="w-4 h-4" aria-hidden="true" />
                                        Send Message
                                    </>
                                )}
                            </button>

                            <div role="status" aria-live="polite" className="min-h-[24px]">
                                {status === 'success' && (
                                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700">
                                        <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                                        Message sent successfully!
                                    </span>
                                )}
                                {status === 'error' && (
                                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-red-600">
                                        <AlertCircle className="w-4 h-4" aria-hidden="true" />
                                        Failed to send. Please email me directly.
                                    </span>
                                )}
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    );
}

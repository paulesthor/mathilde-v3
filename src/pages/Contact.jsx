import { ArrowRight } from 'lucide-react';

export default function Contact() {
    return (
        <div className="w-full min-h-screen flex flex-col justify-center px-6 md:px-16 lg:px-24 py-24 bg-background text-foreground">

            <header className="mb-20">
                <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8">
                    Discutons de <br className="hidden md:block" />votre projet.
                </h1>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24">

                {/* Contact Info */}
                <div className="space-y-12">
                    <div>
                        <span className="font-mono text-xs uppercase tracking-widest opacity-60 mb-3 block">Rendez-vous</span>
                        <p className="font-sans text-xl">
                            123 Rue de l'Atelier<br />
                            75000 Paris<br />
                            <span className="block mt-2 opacity-80 text-base">Uniquement sur rdv.</span>
                        </p>
                    </div>

                    <div>
                        <span className="font-mono text-xs uppercase tracking-widest opacity-60 mb-3 block">Email</span>
                        <a href="mailto:contact@gesta-studio.com" className="font-sans text-xl hover:opacity-70 transition-opacity underline underline-offset-8">
                            contact@gesta-studio.com
                        </a>
                    </div>

                    <div>
                        <span className="font-mono text-xs uppercase tracking-widest opacity-60 mb-3 block">Instagram</span>
                        <a href="https://instagram.com" className="font-sans text-xl hover:opacity-70 transition-opacity flex items-center gap-2">
                            @gesta_studio <ArrowRight className="w-4 h-4" />
                        </a>
                    </div>
                </div>

                {/* Structural Form */}
                <form className="flex flex-col gap-10 border-t border-border pt-10 mt-10 md:border-t-0 md:pt-0 md:mt-0">
                    <div className="relative group">
                        <input
                            type="text"
                            id="name"
                            required
                            className="w-full bg-transparent border-b border-foreground/30 py-4 text-xl font-sans focus:outline-none focus:border-primary transition-colors peer placeholder-transparent"
                            placeholder="Nom complet"
                        />
                        <label
                            htmlFor="name"
                            className="absolute left-0 top-4 text-xl text-foreground/60 transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:font-mono peer-focus:tracking-widest peer-focus:uppercase peer-focus:text-primary peer-valid:-top-4 peer-valid:text-xs peer-valid:font-mono peer-valid:tracking-widest peer-valid:uppercase cursor-text"
                        >
                            Nom complet
                        </label>
                    </div>

                    <div className="relative group">
                        <input
                            type="email"
                            id="email"
                            required
                            className="w-full bg-transparent border-b border-foreground/30 py-4 text-xl font-sans focus:outline-none focus:border-primary transition-colors peer placeholder-transparent"
                            placeholder="Email"
                        />
                        <label
                            htmlFor="email"
                            className="absolute left-0 top-4 text-xl text-foreground/60 transition-all peer-focus:-top-4 peer-focus:text-xs peer-focus:font-mono peer-focus:tracking-widest peer-focus:uppercase peer-focus:text-primary peer-valid:-top-4 peer-valid:text-xs peer-valid:font-mono peer-valid:tracking-widest peer-valid:uppercase cursor-text"
                        >
                            Email
                        </label>
                    </div>

                    <div className="relative group mt-4">
                        <textarea
                            id="message"
                            required
                            rows={4}
                            className="w-full bg-transparent border-b border-foreground/30 py-4 text-xl font-sans focus:outline-none focus:border-primary transition-colors peer placeholder-transparent resize-none"
                            placeholder="Votre projet..."
                        />
                        <label
                            htmlFor="message"
                            className="absolute left-0 top-4 text-xl text-foreground/60 transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:font-mono peer-focus:tracking-widest peer-focus:uppercase peer-focus:text-primary peer-valid:-top-6 peer-valid:text-xs peer-valid:font-mono peer-valid:tracking-widest peer-valid:uppercase cursor-text"
                        >
                            Votre projet...
                        </label>
                    </div>

                    <button
                        type="button"
                        className="self-start mt-4 px-10 py-4 bg-primary text-primary-foreground font-display font-semibold tracking-wide hover:bg-primary/90 transition-colors"
                    >
                        Envoyer
                    </button>
                </form>

            </div>
        </div>
    );
}

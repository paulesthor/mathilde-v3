import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Mail } from 'lucide-react';
import { useState } from 'react';

import logoImage from '../../assets/Gesta - Logo.svg';

export default function SidebarNav() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { name: 'Studio', path: '/about' },
        { name: 'Réalisations', path: '/realisations' },
        { name: 'Prestations', path: '/prestations' },
        { name: 'Créations', path: '/creations' },
        { name: 'Pièces disponibles', path: '/dispo' },
        { name: 'Contact', path: '/contact' },
    ];

    const handleClose = () => setIsOpen(false);

    return (
        <>
            {/* Mobile/Tablet Header (Sticky Top) */}
            <div className="lg:hidden fixed top-0 left-0 right-0 h-20 bg-primary/95 backdrop-blur-md z-50 flex items-center justify-between px-6 border-b border-white/10">
                <Link to="/" className="flex items-center" onClick={handleClose}>
                    <img src={logoImage} alt="Gesta Studio" className="h-8 brightness-0 invert hover:opacity-70 transition-opacity" />
                </Link>
                <button onClick={() => setIsOpen(true)} className="p-2 -mr-2 text-white">
                    <Menu className="w-6 h-6" />
                </button>
            </div>

            {/* Desktop Sidebar (Fixed Left Pane Content) */}
            <div className="hidden lg:flex flex-col h-full justify-between py-12 px-8 2xl:px-12 relative z-10">

                {/* Top: Logo & Nav */}
                <div>
                    <Link to="/" className="block mb-16">
                        <img src={logoImage} alt="Gesta Studio" className="w-40 brightness-0 invert hover:opacity-70 transition-opacity" />
                    </Link>

                    <nav className="flex flex-col space-y-6">
                        {navLinks.map((link) => {
                            const isActive = location.pathname === link.path || (link.path === '/' && location.pathname === '');
                            return (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className={`font-sans tracking-wide text-lg flex items-center gap-4 transition-all duration-300 ${isActive ? 'text-white font-medium' : 'text-white/60 hover:text-white'
                                        }`}
                                >
                                    <span className={`h-[1px] bg-white transition-all duration-300 ${isActive ? 'w-8' : 'w-0'}`}></span>
                                    {link.name}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* Bottom: Context / Socials */}
                <div className="space-y-8">
                    <div className="font-mono text-xs uppercase tracking-widest text-white/50 leading-relaxed max-w-[280px]">
                        <p>123 Rue de l'Atelier</p>
                        <p>75000 Paris</p>
                        <p className="mt-2 text-white/70">Sur rdv uniquement</p>
                    </div>

                    <div className="flex items-center gap-6">
                        <a href="https://instagram.com" target="_blank" rel="noreferrer" className="text-white hover:text-white/70 transition-colors">
                            <Instagram className="w-5 h-5" strokeWidth={1.5} />
                        </a>
                        <a href="mailto:contact@gesta-studio.com" className="text-white hover:text-white/70 transition-colors">
                            <Mail className="w-5 h-5" strokeWidth={1.5} />
                        </a>
                    </div>
                </div>
            </div>

            {/* Mobile Full Screen Menu Drawer */}
            <div className={`fixed inset-0 bg-primary z-[100] transform transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${isOpen ? 'translate-y-0' : '-translate-y-full'} lg:hidden flex flex-col`}>
                <div className="h-20 flex items-center justify-between px-6 border-b border-white/10">
                    <Link to="/" className="flex items-center" onClick={handleClose}>
                        <img src={logoImage} alt="Gesta Studio" className="h-8 brightness-0 invert hover:opacity-70 transition-opacity" />
                    </Link>
                    <button onClick={handleClose} className="p-2 -mr-2 text-white">
                        <X className="w-6 h-6" />
                    </button>
                </div>
                <div className="flex-1 flex flex-col items-center justify-center p-6 space-y-8">
                    {navLinks.map((link, i) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            onClick={handleClose}
                            className="font-display text-4xl font-light text-white hover:text-white/70 transition-colors text-center"
                            style={{ transitionDelay: `${isOpen ? i * 50 : 0}ms` }}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>
            </div>
        </>
    );
}

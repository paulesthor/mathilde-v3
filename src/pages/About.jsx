import aboutImg from '../assets/about_portrait_1772876895435.png';

export default function About() {
    return (
        <div className="w-full h-full flex flex-col md:flex-row min-h-screen">

            {/* 
        Image Side (Split within the split on Desktop) 
      */}
            <div className="w-full md:w-1/2 h-[50vh] md:h-full relative overflow-hidden">
                <img
                    src={aboutImg}
                    alt="L'Atelier Gesta"
                    className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-1000"
                />
                <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>
            </div>

            {/* 
        Content Side 
      */}
            <div className="w-full md:w-1/2 flex flex-col justify-center px-8 md:px-16 py-16 md:py-0 bg-background text-foreground">
                <span className="font-mono text-xs uppercase tracking-[0.3em] text-primary mb-8 block">
                    Chapitre 01
                </span>
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-12">
                    Le Studio.
                </h1>

                <div className="space-y-6 font-sans text-[15px] leading-relaxed text-muted-foreground">
                    <p>
                        Fondé avec la conviction qu'un beau meuble doit traverser les époques, Gesta Studio est un atelier dédié à la tapisserie d'ameublement et à la conception textile.
                    </p>
                    <p>
                        Formée aux techniques traditionnelles, je mets un point d'honneur à utiliser des matériaux nobles (crin végétal, crin animal, toiles de lin) pour restaurer l'âme des sièges d'époque, tout en maîtrisant les mousses haute-résilience pour le mobilier contemporain.
                    </p>
                    <p>
                        Chaque projet commence par une rencontre : comprendre votre intérieur, saisir vos envies de couleurs, et sélectionner le tissu parfait parmi les plus grandes Maisons d'édition.
                    </p>
                </div>

                <div className="mt-16 pt-8 border-t border-border">
                    <img
                        src="/assets/Gesta - Monogramme.svg"
                        alt="Gesta Monogram"
                        className="w-12 h-12 opacity-80"
                    />
                </div>
            </div>

        </div>
    );
}

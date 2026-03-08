import { Link } from 'react-router-dom';
import MinimalModal from '../components/UI/MinimalModal';
import heroImg from '../assets/atelier_hero_3_1772876723027.png';
import detailImg from '../assets/detail_fauteuil_3_1772876738189.png';

export default function Home() {
    return (
        <div className="w-full h-full flex flex-col">

            {/* 
        HERO SECTION (Takes full height of right pane) 
      */}
            <section className="min-h-[90vh] lg:min-h-screen relative overflow-hidden group">
                <div className="absolute inset-0">
                    <img
                        src={heroImg}
                        alt="Hero Interior"
                        className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                    />
                    {/* Subtle overlay to handle the earthy green brand color interaction */}
                    <div className="absolute inset-0 bg-primary/20 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-8 md:p-16 flex flex-col items-start bg-gradient-to-t from-black/60 to-transparent">
                    <h1 className="text-white font-display text-5xl md:text-7xl lg:text-8xl font-medium tracking-tight mb-4 drop-shadow-md">
                        Gesta Studio.
                    </h1>
                    <p className="text-white/90 font-mono text-xs md:text-sm uppercase tracking-[0.2em] max-w-sm drop-shadow-sm">
                        Artisan Tapissier & Création Textile
                    </p>
                </div>
            </section>

            {/* 
        STATEMENT SECTION (Scrolling vertically under hero)
      */}
            <section className="bg-background py-32 px-8 md:px-16 flex flex-col justify-center min-h-[60vh]">
                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-foreground font-medium leading-[1.1] mb-12 max-w-2xl">
                    Redonner vie aux classiques avec audace et minutie.
                </h2>
                <div className="flex flex-col space-y-6 text-lg font-sans text-muted-foreground max-w-xl">
                    <p>
                        Chaque meuble possède une histoire, une architecture propre. Mon travail consiste à respecter cette essence tout en l'ancrant résolument dans notre époque.
                    </p>
                </div>
                <div className="mt-16">
                    <Link to="/about" className="inline-flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-primary hover:text-foreground transition-colors group">
                        <span className="w-8 h-[1px] bg-primary group-hover:bg-foreground transition-colors"></span>
                        Découvrir l'Atelier
                    </Link>
                </div>
            </section>

            {/* 
        FEATURED IMAGE 
      */}
            <section className="h-[70vh] w-full overflow-hidden">
                <img
                    src={detailImg}
                    alt="Fauteuil Detail"
                    className="w-full h-full object-cover filter brightness-90 hover:brightness-100 transition-all duration-700"
                />
            </section>

        </div>
    );
}

import { useState } from 'react';
import MinimalModal from '../components/UI/MinimalModal';
import img1 from '../assets/creation_1_1772876798935.png';
import img2 from '../assets/creation_2_1772876812174.png';
import img3 from '../assets/creation_3_1772876829897.png';

const creationsData = [
    {
        id: 1,
        title: "Coussin Plissé",
        image: img1,
        description: "Objet créé ex nihilo dans mon atelier. Un coussin décoratif réalisé avec un plissé main technique sur velours.",
        details: ["Velours de coton", "Création originale ex nihilo"]
    },
    {
        id: 2,
        title: "Tête de Lit 'Aube'",
        image: img2,
        description: "Création ex nihilo d'une tête de lit capitonnée, pensée et fabriquée de toutes pièces pour s'intégrer parfaitement dans une architecture.",
        details: ["Lin lavé froissé", "Pièce unique sur-mesure"]
    },
    {
        id: 3,
        title: "Banette de Fenêtre",
        image: img3,
        description: "Création ex nihilo de coussins d'alcôve. Imaginés à partir d'une feuille blanche pour concevoir un espace radicalement nouveau.",
        details: ["Laine bouillie", "Créé ex nihilo en atelier"]
    },
    {
        id: 4,
        title: "Rideaux Sur-Mesure",
        image: img2,
        description: "Confection ex nihilo de très grands rideaux doublés pour un projet de loft, avec tête à plis flamands.",
        details: ["Lin dense", "Plis Flamands"]
    },
    {
        id: 5,
        title: "Pouf Architecte",
        image: img1,
        description: "Pièce unique dessinée et créée ex nihilo pour accompagner une chauffeuse vintage.",
        details: ["Structure bois", "Velours frappé"]
    },
    {
        id: 6,
        title: "Store Bateau",
        image: img3,
        description: "Création d'un store bateau sur-mesure pour tamiser la lumière sans masquer la vue.",
        details: ["Voile de lin", "Mécanisme chaînette"]
    }
];

export default function Creations() {
    const [selectedItem, setSelectedItem] = useState(null);

    return (
        <div className="w-full flex flex-col pt-8 md:pt-16 px-6 md:px-12 pb-24">

            <header className="mb-20">
                <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight text-foreground">
                    Créations.
                </h1>
                <p className="mt-6 font-sans text-xl text-muted-foreground max-w-2xl">
                    Mes objets décoratifs uniques, pensés et créés ex nihilo de toutes pièces dans mon atelier.
                </p>
            </header>

            {/* Staggered 2-Column Grid to make the page look fuller */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 pb-16">
                {creationsData.map((item, index) => {
                    // Stagger every even item downwards in desktop view
                    const staggerClass = index % 2 === 1 ? "md:mt-32" : "";

                    return (
                        <article key={item.id} className={`group cursor-pointer flex flex-col ${staggerClass}`} onClick={() => setSelectedItem(item)}>
                            <div className="relative w-full aspect-[4/5] overflow-hidden mb-6 bg-muted shadow-lg shadow-black/5">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-[1500ms] group-hover:scale-105"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-primary/20 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                            </div>

                            <div className="flex flex-col flex-1 pl-2">
                                <h2 className="font-display text-2xl md:text-3xl font-medium tracking-tight group-hover:text-primary transition-colors mb-4">
                                    {item.title}
                                </h2>
                                <p className="font-sans text-muted-foreground text-sm leading-relaxed line-clamp-2">
                                    {item.description}
                                </p>
                            </div>
                        </article>
                    );
                })}
            </div>

            <MinimalModal
                isOpen={!!selectedItem}
                onClose={() => setSelectedItem(null)}
                item={selectedItem}
            />
        </div>
    );
}

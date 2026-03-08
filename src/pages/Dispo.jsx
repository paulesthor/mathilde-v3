import { useState } from 'react';
import MinimalModal from '../components/UI/MinimalModal';
import img1 from '../assets/dispo_1_1772876850053.png';
import img2 from '../assets/dispo_2_1772876865231.png';
import img3 from '../assets/dispo_3_1772876879239.png';

const dispoData = [
    {
        id: 1,
        title: "Chauffeuse 70s",
        price: "450 €",
        image: img1,
        description: "Chauffeuse des années 70 entièrement rhabillée avec un tissu bouclette très contemporain.",
        details: ["Années 1970", "Bouclette écru", "L 60 x P 70 x H 75 cm"]
    },
    {
        id: 2,
        title: "Paire de Bridge",
        price: "890 €",
        image: img2,
        description: "Paire de fauteuils bridge fifties. Le contraste entre le chêne clair et le velours forêt met en valeur l'architecture des sièges.",
        details: ["Années 1950", "Chêne massif", "Velours forêt"]
    },
    {
        id: 3,
        title: "Lampe Abat-jour Plissé",
        price: "180 €",
        image: img3,
        description: "Pied de lampe vintage en laiton associé à un abat-jour entièrement plissé main à l'atelier.",
        details: ["Laiton vintage", "Plissé main", "H 45 cm"]
    },
    {
        id: 4,
        title: "Pouf Bouclette",
        price: "220 €",
        image: img1,
        description: "Petit pouf d'appoint recouvert des chutes de bouclette de la chauffeuse. Zéro déchet.",
        details: ["Bouclette écru", "Création atelier", "Diam 40 cm"]
    },
    {
        id: 5,
        title: "Fauteuil Cocktail",
        price: "650 €",
        image: img2,
        description: "Fauteuil cocktail des années 50, assise refaite à neuf en velours ras.",
        details: ["Années 1950", "Velours ras", "Pieds fuseaux"]
    }
];

export default function Dispo() {
    const [selectedItem, setSelectedItem] = useState(null);

    return (
        <div className="w-full flex flex-col pt-8 md:pt-16 px-6 md:px-12 pb-24">

            <header className="mb-20">
                <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight text-foreground">
                    Pièces Dispo.
                </h1>
            </header>

            {/* Editorial Grid Layout (High-end Lookbook style) */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 mt-12 pb-16">
                {dispoData.map((item, index) => {
                    // Assign varying grid spans to create a dynamic "bento/lookbook" feel
                    let gridClass = "md:col-span-4"; // Default small item
                    let aspectClass = "aspect-[4/5]";
                    let titleSize = "text-xl";

                    // The first item acts as a "featured" piece taking up more space
                    if (index === 0) {
                        gridClass = "md:col-span-8";
                        aspectClass = "aspect-[16/9] md:aspect-[2/1]"; // Wide
                        titleSize = "text-2xl md:text-3xl";
                    }
                    // Make the second item a tall portrait
                    else if (index === 1) {
                        gridClass = "md:col-span-4";
                        aspectClass = "aspect-[3/4]";
                    }
                    // The rest fall into a 3-column row naturally
                    else {
                        gridClass = "md:col-span-4";
                        aspectClass = "aspect-square";
                    }

                    return (
                        <article
                            key={item.id}
                            className={`group cursor-pointer flex flex-col ${gridClass}`}
                            onClick={() => setSelectedItem(item)}
                        >
                            <div className={`relative w-full ${aspectClass} overflow-hidden mb-4 bg-muted border border-border/50`}>
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                                    loading="lazy"
                                />

                                {/* Permanent Price Tag for better UX in "Boutique" mode */}
                                <div className="absolute top-4 right-4 bg-background px-3 py-1.5 shadow-sm z-20">
                                    <span className="font-mono text-xs font-medium text-foreground tracking-widest">{item.price}</span>
                                </div>

                                {/* Click indication overlay on hover */}
                                <div className="absolute inset-0 bg-primary/20 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 pointer-events-none flex items-center justify-center">
                                    <span className="bg-background text-foreground font-mono text-[10px] uppercase tracking-[0.2em] px-4 py-2 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                                        Voir les détails
                                    </span>
                                </div>
                            </div>

                            <div className="flex flex-col gap-1 w-full pl-1">
                                <h2 className={`font-display font-medium tracking-tight group-hover:text-primary transition-colors ${titleSize}`}>
                                    {item.title}
                                </h2>
                                {/* Show a snippet of the description only on the featured item to add editorial texture */}
                                {index === 0 && (
                                    <p className="font-sans text-muted-foreground text-sm mt-2 max-w-xl">
                                        {item.description}
                                    </p>
                                )}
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

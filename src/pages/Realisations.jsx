import { useState } from 'react';
import MinimalModal from '../components/UI/MinimalModal';
import img1 from '../assets/realisation_1_1772876750475.png';
import img2 from '../assets/realisation_2_1772876763699.png';
import img3 from '../assets/realisation_3_1772876783169.png';

const realisationsData = [
    {
        id: 1,
        title: "Fauteuil Voltaire",
        image: img1,
        description: "Restauration complète de l'assise avec une garniture traditionnelle.",
        details: ["Garniture traditionnelle", "Tissu Pierre Frey", "Clous apparents noirs"]
    },
    {
        id: 2,
        title: "Chaises Médaillon",
        image: img2,
        description: "Le bois brut contrastant avec un luxueux velours de mohair bleu profond.",
        details: ["Aérogommage bois brut", "Velours Mohair", "Passepoil ton sur ton"]
    },
    {
        id: 3,
        title: "Banquette Napoléon III",
        image: img3,
        description: "Création d'une assise sur mesure avec un tissu géométrique structurant.",
        details: ["Mousse HR", "Tissu géométrique Dedar"]
    }
];

export default function Realisations() {
    const [selectedItem, setSelectedItem] = useState(null);

    return (
        <div className="w-full flex flex-col pt-8 md:pt-16 px-6 md:px-12 pb-24">

            <header className="mb-20">
                <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tight text-foreground">
                    Projets Phares.
                </h1>
            </header>

            {/* Disorganized Editorial Layout */}
            <div className="flex flex-col space-y-32 md:space-y-48 pb-16">
                {realisationsData.map((item, index) => {
                    let layoutClass = "";
                    let imageClass = "";
                    let aspectClass = "";

                    // Destructure the grid layout
                    if (index === 0) {
                        layoutClass = "md:flex-row items-end gap-12 md:mr-[10%]";
                        imageClass = "w-full md:w-[60%]";
                        aspectClass = "aspect-[4/3]";
                    } else if (index === 1) {
                        layoutClass = "md:flex-row-reverse items-start gap-16 md:mt-[-10vh] md:ml-[5%]";
                        imageClass = "w-full md:w-[50%]";
                        aspectClass = "aspect-[3/4]";
                    } else {
                        layoutClass = "md:flex-row items-center gap-24 md:mr-[20%]";
                        imageClass = "w-full md:w-[40%]";
                        aspectClass = "aspect-square";
                    }

                    return (
                        <article key={item.id} className={`group cursor-pointer flex flex-col ${layoutClass}`} onClick={() => setSelectedItem(item)}>
                            <div className={`relative ${imageClass} ${aspectClass} overflow-hidden mb-8 md:mb-0`}>
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
                                    loading="lazy"
                                />
                                {/* Structural overlay color fill */}
                                <div className="absolute inset-0 bg-primary/20 mix-blend-multiply opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                            </div>

                            <div className="flex flex-col flex-1 justify-center max-w-sm pt-4 md:pt-0">
                                <span className="font-mono text-xs uppercase tracking-widest text-primary mb-6 block opacity-80">
                                    0{index + 1} / 0{realisationsData.length}
                                </span>
                                <h2 className="font-display text-4xl lg:text-5xl font-medium tracking-tight group-hover:text-primary transition-colors leading-[1.1] mb-6">
                                    {item.title}
                                </h2>
                                <p className="font-sans text-muted-foreground text-[15px] leading-relaxed">
                                    {item.description}
                                </p>
                            </div>
                        </article>
                    )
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

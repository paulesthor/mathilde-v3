import React from 'react';

const prestationsData = [
    {
        id: "renovation",
        title: "1) Rénovation de Sièges",
        description: "De la réfection complète à la couverture simple, je redonne vie à vos fauteuils, chaises et canapés selon les règles de l'art.",
        details: [
            "Garniture traditionnelle (crin animal/végétal, ressorts, piquage main) garantissant longévité et respect du patrimoine.",
            "Garniture contemporaine (mousse Haute Résilience) alliant confort absolu et lignes tendues.",
            "Réfection de la couverture seule lorsque la garniture existante est saine."
        ]
    },
    {
        id: "rideaux",
        title: "2) Rideaux",
        description: "Habillage de vos fenêtres pour structurer l'espace, tamiser la lumière ou sublimer votre décoration.",
        details: [
            "Confection de rideaux sur-mesure (doublés, occultants, finitions à la main).",
            "Création de stores bateaux ou voilages légers.",
            "Conseils personnalisés sur le choix des textiles, des tringles et des mécanismes."
        ]
    },
    {
        id: "confection",
        title: "3) Confection sur mesure",
        description: "Création d'objets et d'éléments textiles uniques, pensés spécifiquement pour votre intérieur.",
        details: [
            "Têtes de lit personnalisées (capitonnées, lisses, à motifs).",
            "Coussins d'ornement, housses, banquettes de fenêtre sur-mesure.",
            "Sélection pointue de tissus d'éditeurs adaptés à vos envies."
        ]
    }
];

export default function Prestations() {
    return (
        // Container fixed to viewport height, no scroll
        <div className="w-full h-[100dvh] flex flex-col pt-6 md:pt-10 px-6 md:px-12 pb-6 bg-background text-foreground overflow-hidden">

            <header className="mb-6 shrink-0">
                <h1 className="font-display text-4xl md:text-5xl font-bold tracking-tight">
                    Prestations.
                </h1>
                <p className="mt-2 font-sans text-base md:text-lg text-muted-foreground max-w-2xl">
                    Découvrez le déroulement de mes services professionnels pour vos projets textiles.
                </p>
            </header>

            {/* Architectural Grid Layout (Luxury Editorial) */}
            <div className="flex-1 w-full grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-12 min-h-0 relative">

                {/* Decorative horizontal lines */}
                <div className="hidden lg:block absolute top-[33%] left-0 right-0 h-[1px] bg-border/40 pointer-events-none"></div>
                <div className="hidden lg:block absolute top-[66%] left-0 right-0 h-[1px] bg-border/40 pointer-events-none"></div>

                {prestationsData.map((prest, index) => {
                    const cleanTitle = prest.title.replace(/^\d+\)\s*/, '');

                    // Asymmetrical positioning logic for an editorial feel
                    let colSpanClass = "";
                    if (index === 0) colSpanClass = "lg:col-span-5 lg:col-start-1"; // Top Left
                    if (index === 1) colSpanClass = "lg:col-span-6 lg:col-start-7"; // Middle Right
                    if (index === 2) colSpanClass = "lg:col-span-5 lg:col-start-4"; // Bottom Center

                    return (
                        <article key={prest.id} className={`flex flex-col relative group h-full justify-center ${colSpanClass}`}>
                            <div className="bg-background/80 backdrop-blur-sm relative z-10 py-4">

                                {/* 01, 02, 03 subtle numbering in green */}
                                <span className="font-mono text-xs text-primary/60 tracking-widest mb-2 block">
                                    / 0{index + 1}
                                </span>

                                <h2 className="font-display text-3xl xl:text-4xl mb-4 tracking-tight leading-tight text-foreground transition-colors group-hover:text-primary">
                                    {cleanTitle}
                                </h2>

                                <div className="flex flex-col xl:flex-row gap-6 xl:gap-12 mt-4">
                                    <div className="xl:w-1/2">
                                        <p className="font-sans text-base lg:text-lg font-light leading-relaxed text-foreground/80">
                                            {prest.description}
                                        </p>
                                    </div>
                                    <div className="xl:w-1/2">
                                        <ul className="flex flex-col gap-3">
                                            {prest.details.map((detail, idx) => (
                                                <li key={idx} className="flex items-start gap-3">
                                                    <span className="font-mono text-[8px] mt-2 text-primary font-bold">✦</span>
                                                    <span className="font-sans font-light text-sm text-muted-foreground">{detail}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </article>
                    );
                })}
            </div>

        </div>
    );
}

// Definimos la interfaz aquí mismo
export interface HeroSlideData {
    title: string;
    excerpt: string;
    image: string;
    link: string;
    badge?: string;
    ctaText?: string;
}

export const heroSlidesConfig: HeroSlideData[] = [
    {
        title: "Cien días bajo presión",
        excerpt: "Auditoría democrática de los primeros 100 días del gobierno de Abelardo de la Espriella",
        image: "https://api.ilsa.org.co/wp-content/uploads/2026/11/image1.jpg",
        link: "/noticias/especiales/cien-dias-bajo-presion",
        badge: "Informe Especial",
        ctaText: "Ver informe"
    },
    {
        title: "Paramilitarismo del siglo XXI",
        excerpt: "Actualidad del orden contrainsurgente en Colombia",
        image: "https://api.ilsa.org.co/wp-content/uploads/2026/10/Paramilitarismo-del-siglo-XXI-Banner-Home.webp",
        link: "/publicaciones/paramilitarismo-del-siglo-xxi",
        badge: "Publicación",
        ctaText: "Conocer más"
    },
    {
        title: "Comunicado II Encuentro de Territorialidades Campesinas",
        excerpt: "Comunicado a la opinión pública nacional e internacional, a las autoridades gubernamentales, a la Rama Judicial y a los sectores populares de Colombia.",
        image: "https://api.ilsa.org.co/wp-content/uploads/2026/09/Cominicado-II-Encuentro-de-territorialidades-campesinas.webp",
        link: "/noticias/especiales/comunicado-segundo-encuentro-territorialidades-campesinas",
        badge: "Comunicado",
        ctaText: "Leer comunicado"
    },

    {
        title: "La Fête de l'Humanité 2026",
        excerpt: "Tres días de cultura, debate político y encuentro popular de la mano de APDH Colombie e ILSA.",
        image: "/images/Fête de l'Humanité/Fête de l'Humanité (1).jpeg",
        link: "/noticias/especiales/fete-de-lhumanite",
        badge: "Especial",
        ctaText: "Ver artículo y galería"
    },
    {
        title: "Justicia climática feminista",
        excerpt: "La urgencia de una justicia climática feminista ante el avance de las ultraderechas",
        image: "https://api.ilsa.org.co/wp-content/uploads/2026/07/Portada-03.webp",
        link: "https://ilsa.org.co/2026/07/justicia-climatica-feminista-ultraderechas/",
        badge: "Análisis",
        ctaText: "Leer análisis"
    },
    {
        title: "Galería de la memoria del estallido social",
        excerpt: "A cinco años del estallido, la comunicación sigue siendo un acto político.",
        image: "https://api.ilsa.org.co/wp-content/uploads/2026/08/Convocatoria-Galeria-de-la-memoria-Banner.webp",
        link: "/noticias/especiales/convocatoria-28a",
        badge: "Convocatoria",
        ctaText: "Ver convocatoria"
    },
    {
        title: "Voces en movimiento",
        excerpt: "Promovemos el pensamiento crítico y el acompañamiento a movimientos sociales en América Latina.",
        image: "https://api.ilsa.org.co/wp-content/uploads/2026/01/Voces-en-movimiento-Destacada.webp",
        link: "/Voces-en-movimiento",
        badge: "Mujeres",
        ctaText: "Conoce más"
    },
    {
        title: "Jurimprudencias",
        excerpt: "Retomamos el legado crítico de 1990 en formato podcast. Un espacio sonoro para repensar el derecho alternativo y la teoría jurídica.",
        image: "https://api.ilsa.org.co/wp-content/uploads/2026/01/Slider-Podcast.webp",
        link: "https://open.spotify.com/show/1QUNFi8S1z16xZpU4ZIpSa",
        badge: "Podcast",
        ctaText: "Escucha ahora"
    },

];
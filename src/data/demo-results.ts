import type { RecommendedMovie } from "@/lib/types/mood";

/** Offline-friendly curated picks — poster paths verified against TMDB CDN conventions */
export function getDemoRaw(): Omit<RecommendedMovie, "why" | "vibeLine" | "soundtrackVibe" | "compatibility">[] {
  return [
    {
      id: 335984,
      title: "Blade Runner 2049",
      overview:
        "Young Blade Runner K’s discovery leads him on a quest to find Rick Deckard.",
      poster_path: "/gajva2L0rTYk5XoK0Fvev9GQZjw.jpg",
      backdrop_path: "/sAtoMqDVy9SBULKzF2cuUkLzN7m.jpg",
      release_date: "2017-10-04",
      vote_average: 7.5,
      runtime: 164,
      genres: [
        { id: 878, name: "Science Fiction" },
        { id: 18, name: "Drama" },
      ],
    },
    {
      id: 496243,
      title: "Parasite",
      overview: "Greed and class threaten a symbiotic relationship between two families.",
      poster_path: "/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
      backdrop_path: "/hiKmpZMGZsrkA3cdce9a7AosmSi.jpg",
      release_date: "2019-05-30",
      vote_average: 8.5,
      runtime: 132,
      genres: [
        { id: 35, name: "Comedy" },
        { id: 18, name: "Drama" },
        { id: 53, name: "Thriller" },
      ],
    },
    {
      id: 157336,
      title: "Interstellar",
      overview: "Explorers travel through a wormhole in space to ensure humanity’s survival.",
      poster_path: "/zDNAObgFKp2Tgv8J7vSy2Y8N96a.jpg",
      backdrop_path: "/xJHokMbljvjADYdit5fK5VQsXEG.jpg",
      release_date: "2014-11-05",
      vote_average: 8.3,
      runtime: 169,
      genres: [
        { id: 12, name: "Adventure" },
        { id: 18, name: "Drama" },
        { id: 878, name: "Science Fiction" },
      ],
    },
    {
      id: 27205,
      title: "Inception",
      overview: "A thief who steals secrets through dreams is given a chance at redemption.",
      poster_path: "/9gk7adHYeDvHkCSEqPaQbUJtGAG.jpg",
      backdrop_path: "/yuaD7E4n5pCThS4a3hR5EfOgzjC.jpg",
      release_date: "2010-07-15",
      vote_average: 8.4,
      runtime: 148,
      genres: [
        { id: 28, name: "Action" },
        { id: 878, name: "Science Fiction" },
        { id: 12, name: "Adventure" },
      ],
    },
    {
      id: 313369,
      title: "La La Land",
      overview: "An actress and a musician chase dreams in Los Angeles.",
      poster_path: "/uDO8zWDhfWwoFdKS4uiPUr4fnqo.jpg",
      backdrop_path: null,
      release_date: "2016-12-01",
      vote_average: 8.0,
      runtime: 128,
      genres: [
        { id: 10402, name: "Music" },
        { id: 10749, name: "Romance" },
        { id: 18, name: "Drama" },
      ],
    },
    {
      id: 155,
      title: "The Dark Knight",
      overview: "Batman raises the stakes in his war on crime.",
      poster_path: "/qJ2tW6WMUDux9r6At7NfhY0NQ7.jpg",
      backdrop_path: "/hqkIcbrOHL86UncnHIsHV27TkNp.jpg",
      release_date: "2008-07-14",
      vote_average: 8.5,
      runtime: 152,
      genres: [
        { id: 28, name: "Action" },
        { id: 80, name: "Crime" },
        { id: 18, name: "Drama" },
      ],
    },
  ];
}

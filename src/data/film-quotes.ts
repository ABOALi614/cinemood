export const FILM_LOADING_QUOTES = [
  { line: "Movies are dreams that you never forget.", from: "The Fabelmans" },
  { line: "The screen is a magic mirror.", from: "Hugo" },
  { line: "We are who we choose to be.", from: "Spider-Man" },
  { line: "Sometimes the wrong train takes you to the right station.", from: "The Lunchbox" },
  { line: "What is a movie?", from: "Sunset Boulevard" },
  { line: "I want to believe.", from: "The X-Files (spirit)" },
  { line: "The things you own end up owning you.", from: "Fight Club" },
  { line: "Hope is a good thing.", from: "The Shawshank Redemption" },
  { line: "Keep breathing. That's the important thing.", from: "Gravity" },
  { line: "All those moments will be lost in time…", from: "Blade Runner" },
] as const;

export function randomQuote() {
  return FILM_LOADING_QUOTES[Math.floor(Math.random() * FILM_LOADING_QUOTES.length)];
}

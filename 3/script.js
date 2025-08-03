// Starter data
const movies = [
  { title: "Inception", genre: "Sci-Fi", rating: 8.8 },
  { title: "Frozen", genre: "Animation", rating: 7.5 },
  { title: "The Godfather", genre: "Crime", rating: 9.2 },
  { title: "Interstellar", genre: "Sci-Fi", rating: 8.6 }
];


const allMovies = movies.map(({ title, genre, rating }) => 
  `${title} (${genre}) - Rating: ${rating}`
);

const sciFiMovies = movies
  .filter(movie => movie.genre === "Sci-Fi")
  .map(({ title, rating }) => `${title} - Rating: ${rating}`);

const topRatedMovies = movies
  .filter(movie => movie.rating >= 8.8)
  .map(({ title, rating }) => `${title} - Rating: ${rating}`);

document.getElementById("all-movies").innerHTML = `
  <strong>All Movies:</strong><br>${allMovies.join('<br>')}`;

document.getElementById("sci-fi-movies").innerHTML = `
  <strong>Sci-Fi Movies:</strong><br>${sciFiMovies.join('<br>')}`;

document.getElementById("top-rated-movies").innerHTML = `
  <strong>Top Rated Movies (≥ 8.8):</strong><br>${topRatedMovies.join('<br>')}`;


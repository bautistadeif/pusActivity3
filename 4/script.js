// Starter data
const settings = {
  darkMode: true,
  notifications: false,
  autoSave: true,
  spellCheck: false,
  grammarCheck: true
};

const movies = [
  { title: "Inception", genre: "Sci-Fi", rating: 8.8 },
  { title: "The Room", genre: "Drama", rating: 3.7 },
  { title: "Interstellar", genre: "Sci-Fi", rating: 8.6 },
  { title: "Twilight", genre: "Romance", rating: 5.2 },
  { title: "Parasite", genre: "Thriller", rating: 8.6 }
];

const highRatedMovies = movies.filter(movie => movie.rating >= 8);

const movieDescriptions = highRatedMovies.map(
  ({ title, genre, rating }) => `${title} (${genre}) - ${rating} ⭐`
);

const recommend = (movie, minRating = 8) => movie.rating >= minRating;

document.getElementById("high-rated-movies").innerHTML = `
  <strong>High Rated Movies:</strong><br>
  ${highRatedMovies.map(movie => `${movie.title} - Rating: ${movie.rating}`).join('<br>')}
`;

document.getElementById("movie-descriptions").innerHTML = `
  <strong>Movie Descriptions:</strong><br>
  ${movieDescriptions.join('<br>')}
`;

document.getElementById("recommendations").innerHTML = `
  <strong>Recommendations:</strong><br>
  Is Interstellar recommended? ${recommend(movies[2]) ? 'Yes' : 'No'}<br>
  Is Twilight recommended? ${recommend(movies[3]) ? 'Yes' : 'No'}
`;

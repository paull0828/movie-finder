// ✅ Moved searchMovies and displayMovies outside DOMContentLoaded
async function searchMovies(movieName) {
  const movieResults = document.getElementById("movieResults");

  try {
    movieResults.innerHTML = '<div class="loading">Searching movies...</div>';

    const response = await fetch(
      `https://www.omdbapi.com/?s=${encodeURIComponent(
        movieName
      )}&apikey=4b3491f`
    );
    const data = await response.json();

    if (data.Response === "False") {
      throw new Error(data.Error || "No movies found");
    }

    displayMovies(data.Search);
  } catch (error) {
    movieResults.innerHTML = `
      <div class="error-message">
        ${error.message || "Error searching movies. Please try again."}
      </div>
    `;
  }
}

function displayMovies(movies) {
  const movieResults = document.getElementById("movieResults");

  movieResults.innerHTML = `
    <div class="movies-grid">
      ${movies
        .map(
          (movie) => `
          <div class="movie-card">
            <img
              src="${
                movie.Poster !== "N/A"
                  ? movie.Poster
                  : "https://via.placeholder.com/300x450?text=No+Poster"
              }"
              alt="${movie.Title}"
              class="movie-poster"
            >
            <div class="movie-info">
              <h3 class="movie-title">${movie.Title}</h3>
              <div class="movie-year">${movie.Year}</div>
            </div>
          </div>
        `
        )
        .join("")}
    </div>
  `;
}

// ✅ Kept only DOM setup inside DOMContentLoaded
document.addEventListener("DOMContentLoaded", () => {
  const movieForm = document.getElementById("movieForm");

  movieForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const movieName = document.getElementById("movieInput").value.trim();
    if (movieName) {
      await searchMovies(movieName);
    }
  });
});

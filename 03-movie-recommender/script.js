const movies = [
  { title: "Inception", genre: "Sci-Fi", rating: 8.8 },
  { title: "Frozen", genre: "Animation", rating: 7.5 },
  { title: "The Godfather", genre: "Crime", rating: 9.2 },
  { title: "Interstellar", genre: "Sci-Fi", rating: 8.6 }
];

function recommend(movie, minRating = 8) {
  return movie.rating >= minRating;
}

const recommended = movies
  .filter(movie => recommend(movie))
  .map(m => `${m.title} (${m.genre}) - ${m.rating.toFixed(1)} ⭐`);

const listEl = document.getElementById("recommended-list");
if (recommended.length === 0) {
  const li = document.createElement("li");
  li.textContent = "No movies meet the threshold.";
  listEl.appendChild(li);
} else {
  recommended.forEach(line => {
    const li = document.createElement("li");
    li.textContent = line;
    listEl.appendChild(li);
  });
}

console.log("Recommended movies:", recommended);

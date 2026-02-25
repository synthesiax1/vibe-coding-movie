const API_KEY = "d15e6e4174133970a31a266c489fbfdc";
const API_URL = "https://api.themoviedb.org/3/movie/now_playing";
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w342"; // 포스터 이미지 사이즈

const movieGrid = document.getElementById("movie-grid");
const loadingEl = document.getElementById("loading");
const errorEl = document.getElementById("error");

async function fetchNowPlaying() {
  try {
    loadingEl.hidden = false;
    errorEl.hidden = true;

    const url = `${API_URL}?api_key=${API_KEY}&language=ko-KR&page=1&region=KR`;
    const res = await fetch(url);

    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }

    const data = await res.json();
    renderMovies(data.results || []);
  } catch (err) {
    console.error(err);
    errorEl.hidden = false;
  } finally {
    loadingEl.hidden = true;
  }
}

function renderMovies(movies) {
  movieGrid.innerHTML = "";

  if (!movies.length) {
    movieGrid.innerHTML = "<p>현재 상영 중인 영화가 없습니다.</p>";
    return;
  }

  const fragment = document.createDocumentFragment();

  movies.forEach((movie) => {
    const title = movie.title || movie.original_title || "제목 없음";
    const rating = movie.vote_average ? movie.vote_average.toFixed(1) : "N/A";
    const releaseDate = movie.release_date || "";
    const year = releaseDate ? releaseDate.split("-")[0] : "";

    const card = document.createElement("article");
    card.className = "movie-card";

    const posterWrapper = document.createElement("div");
    posterWrapper.className = "movie-poster-wrapper";

    if (movie.poster_path) {
      const img = document.createElement("img");
      img.className = "movie-poster";
      img.src = `${IMAGE_BASE_URL}${movie.poster_path}`;
      img.alt = `${title} 포스터`;
      posterWrapper.appendChild(img);
    } else {
      const placeholder = document.createElement("div");
      placeholder.style.fontSize = "0.8rem";
      placeholder.style.color = "#999";
      placeholder.textContent = "포스터 없음";
      posterWrapper.appendChild(placeholder);
    }

    const titleEl = document.createElement("div");
    titleEl.className = "movie-title";
    titleEl.innerHTML = `<span>${title}</span>`;

    const metaEl = document.createElement("div");
    metaEl.className = "movie-meta";

    const badgeEl = document.createElement("span");
    badgeEl.className = "badge";
    badgeEl.textContent = year || "NOW";

    const ratingEl = document.createElement("div");
    ratingEl.className = "rating";
    ratingEl.innerHTML = `<span class="rating-star">★</span><span>${rating}</span>`;

    metaEl.appendChild(badgeEl);
    metaEl.appendChild(ratingEl);

    card.appendChild(posterWrapper);
    card.appendChild(titleEl);
    card.appendChild(metaEl);

    fragment.appendChild(card);
  });

  movieGrid.appendChild(fragment);
}

// 페이지 로드 시 데이터 가져오기
document.addEventListener("DOMContentLoaded", fetchNowPlaying);


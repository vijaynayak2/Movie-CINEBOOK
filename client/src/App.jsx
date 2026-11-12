

import { useState, useEffect } from 'react'

const API_URL = 'http://localhost:5000/api/movies/now-playing'
const theatres = [
  {
    id: 1,
    name: 'CineBook Grand Cinema',
    location: 'City Centre',
    screens: 4,
    price: 180
  },
  {
    id: 2,
    name: 'Royal Multiplex',
    location: 'Central Mall',
    screens: 5,
    price: 220
  },
  {
    id: 3,
    name: 'Galaxy Cinemas',
    location: 'Downtown',
    screens: 3,
    price: 150
  }
]

// TMDB genre IDs and their names
const genreMap = {
  28: 'Action',
  12: 'Adventure',
  16: 'Animation',
  35: 'Comedy',
  80: 'Crime',
  99: 'Documentary',
  18: 'Drama',
  10751: 'Family',
  14: 'Fantasy',
  36: 'History',
  27: 'Horror',
  9648: 'Mystery',
  10749: 'Romance',
  878: 'Sci-Fi',
  53: 'Thriller',
  10752: 'War',
  37: 'Western',
}

const categories = [
  'All Movies',
  'Action',
  'Adventure',
  'Fantasy',
  'Drama',
  'Thriller',
]


function App() {
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState('All Movies')

  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [featuredIndex, setFeaturedIndex] = useState(0)
  const [selectedMovie, setSelectedMovie] = useState(null)
  const [selectedTheatre, setSelectedTheatre] = useState(null)
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error('Failed to fetch movies')
        }

        const data = await response.json()

        const formattedMovies = data.map((movie) => ({
          id: movie.id,
          title: movie.title || movie.original_title,
          genres: movie.genre_ids
            ?.map((id) => genreMap[id])
            .filter(Boolean) || [],
          year: movie.release_date
            ? movie.release_date.substring(0, 4)
            : 'TBA',
          rating: movie.vote_average
            ? movie.vote_average.toFixed(1)
            : 'N/A',
          image: movie.poster_path
            ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
            : null,
        }))

        setMovies(formattedMovies)
      } catch (err) {
        console.error('Movie API error:', err)
        setError('Unable to load movies. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchMovies()
  }, [])

    // Automatically change the featured movie every 5 seconds
  useEffect(() => {
    // No need to rotate if there is only one movie
    if (movies.length <= 1) return

    const interval = setInterval(() => {
      setFeaturedIndex((previousIndex) =>
        (previousIndex + 1) % movies.length
      )
    }, 5000)

    // Stop the timer when this effect is cleaned up
    return () => clearInterval(interval)
  }, [movies.length])


  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesCategory =
      activeCategory === 'All Movies' ||
      movie.genres.includes(activeCategory)

    return matchesSearch && matchesCategory
  })
    // Get the movie currently selected for the featured poster
  const featuredMovie = movies.length > 0
    ? movies[featuredIndex % movies.length]
    : null
  // Move to the previous featured movie
const previousMovie = () => {
  setFeaturedIndex((currentIndex) =>
    (currentIndex - 1 + movies.length) % movies.length
  )
}

// Move to the next featured movie
const nextMovie = () => {
  setFeaturedIndex((currentIndex) =>
    (currentIndex + 1) % movies.length
  )
}
// Display the booking screen when a movie is selected
if (selectedMovie) {
  return (
    <div className="booking-page">

      <nav className="booking-navbar">
        <div className="brand premium-gold">
          CINEBOOK
          <small>THE ART OF CINEMA</small>
        </div>

        <button
          className="booking-back-btn"
          onClick={() => setSelectedMovie(null)}
        >
          ← BACK TO MOVIES
        </button>
      </nav>

      <main className="booking-content">

        <span className="eyebrow">
          YOUR CINEMATIC EXPERIENCE STARTS HERE
        </span>

        <h1>
          BOOK YOUR <span className="premium-gold">TICKETS</span>
        </h1>

        <div className="booking-movie-card">

          <div className="booking-movie-poster">
            {selectedMovie.image ? (
              <img
                src={selectedMovie.image}
                alt={selectedMovie.title}
              />
            ) : (
              <div>Poster unavailable</div>
            )}
          </div>

          <div className="booking-movie-details">

            <span className="eyebrow">
              SELECTED MOVIE
            </span>

            <h2>{selectedMovie.title}</h2>

            <p>
              {selectedMovie.genres.join(' · ') || 'Genre TBA'}
            </p>

            <p>
              Release Year: {selectedMovie.year}
            </p>

            <p>
              ⭐ {selectedMovie.rating}
            </p>

          </div>

        </div>

        <div className="booking-next-section">
  <h2>Choose Your Theatre</h2>

  <p>Select a cinema to continue booking your tickets.</p>

  <div className="theatre-list">
    {theatres.map((theatre) => (
      <div
        className={`theatre-card ${
          selectedTheatre?.id === theatre.id ? 'selected' : ''
        }`}
        key={theatre.id}
      >
        <div className="theatre-details">
          <h3>{theatre.name}</h3>

          <p>📍 {theatre.location}</p>

          <p>{theatre.screens} Screens</p>

          <p>Starting from ₹{theatre.price}</p>
        </div>

        <button
          className="theatre-select-btn"
          onClick={() => setSelectedTheatre(theatre)}
        >
          {selectedTheatre?.id === theatre.id
            ? 'SELECTED ✓'
            : 'SELECT THEATRE'}
        </button>
      </div>
    ))}
  </div>

  {selectedTheatre && (
    <div className="theatre-confirmation">
      <p>
        Selected Theatre: <strong>{selectedTheatre.name}</strong>
      </p>

      <p>
        Ticket price starts from ₹{selectedTheatre.price}
      </p>

      <button
        className="theatre-select-btn"
        onClick={() => alert('Theatre selected! Showtime selection is coming next.')}
      >
        CONTINUE →
      </button>
    </div>
  )}
</div>

      </main>

    </div>
  )
}
  return (
    <div className="min-h-screen bg-[#080808] text-white">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#" className="brand premium-gold">
          CINEBOOK
          <small>THE ART OF CINEMA</small>
        </a>

        <div className="nav-links">
          <a href="#home" className="active">Home</a>
          <a href="#movies">Movies</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-actions">
          <button className="login-btn">Sign In</button>
          <button className="gold-btn">Get Started</button>
        </div>
      </nav>

      {/* HERO SECTION */}
      <main>
        <section id="home" className="hero">
          <div className="hero-content">
            <span className="eyebrow">
              ✦ YOUR PREMIUM CINEMA EXPERIENCE
            </span>

            <h1>
              EXPERIENCE
              <br />
              CINEMA <span className="premium-gold">BEYOND</span>
              <br />
              THE ORDINARY.
            </h1>

            <p>
              Discover extraordinary stories. Find your next favourite
              film and reserve your perfect seat.
            </p>

            <div className="hero-actions">
              <a href="#movies" className="gold-btn">
                Explore Movies <span>→</span>
              </a>
              <a href="#movies" className="outline-btn">
                Discover More
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <strong>100+</strong>
                <span>Movies</span>
              </div>
              <div>
                <strong>50+</strong>
                <span>Theatres</span>
              </div>
              <div>
                <strong>10K+</strong>
                <span>Movie Lovers</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-glow"></div>
              <div className="carousel-controls">

  <button
    className="carousel-arrow"
    onClick={previousMovie}
    disabled={movies.length <= 1}
    aria-label="Previous movie"
  >
    ‹
  </button>

  <div className="carousel-dots">
    {movies.slice(0, 10).map((movie, index) => (
      <button
        key={movie.id}
        className={`carousel-dot ${
          featuredIndex % movies.length === index ? 'active' : ''
        }`}
        onClick={() => setFeaturedIndex(index)}
        aria-label={`Show ${movie.title}`}
      />
    ))}
  </div>

  <button
    className="carousel-arrow"
    onClick={nextMovie}
    disabled={movies.length <= 1}
    aria-label="Next movie"
  >
    ›
  </button>

</div>
            <div className="hero-poster">
  <img
    key={featuredMovie?.id || 'featured'}
    src={
      featuredMovie?.image ||
      'https://image.tmdb.org/t/p/w780/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg'
    }
    alt={featuredMovie?.title || 'Featured movie poster'}
  />

  <div className="poster-overlay">
    <span>✦ NOW SHOWING</span>

    <h2>
      {featuredMovie?.title || 'DISCOVER CINEMA'}
    </h2>

    <p>
      {featuredMovie
        ? `${featuredMovie.genres.slice(0, 2).join(' · ')} · ${featuredMovie.year}`
        : 'Your premium cinema experience'}
    </p>
  </div>
</div>
            <div className="floating-label">
              <span>✦</span> RECOMMENDED FOR YOU
            </div>
          </div>
        </section>

        {/* MOVIE SECTION */}
        <section id="movies" className="movies-section">

          <div className="section-heading">
            <div>
              <span className="eyebrow">THE COLLECTION</span>
              <h2>Discover <span className="premium-gold">Movies</span></h2>
              <p>Find the stories worth experiencing on the big screen.</p>
            </div>

            <div className="movie-search">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search movies..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {/* CATEGORIES */}
          <div className="categories">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={
                  activeCategory === category
                    ? 'category active-category'
                    : 'category'
                }
              >
                {category}
              </button>
            ))}
          </div>

          {/* MOVIE CARDS */}
          {loading && (
  <div className="empty-state">Loading movies...</div>
)}

{error && (
  <div className="empty-state">{error}</div>
)}
          <div className="movie-grid">
  {!loading && !error && filteredMovies.map((movie) => (
              <article className="movie-card" key={movie.id}>
                <div className="movie-poster">
{movie.image ? (
  <img src={movie.image} alt={movie.title} />
) : (
  <div className="poster-placeholder">Poster unavailable</div>
)}
                  <span className="rating">
<span>★ {movie.rating}</span>                  </span>

                  <button
  className="poster-book-btn"
  onClick={() => setSelectedMovie(movie)}
>
  BOOK TICKETS →
</button>
                </div>

                <div className="movie-info">
                  <h3>{movie.title}</h3>
                  <div>
                    <span>{movie.genres.join(' · ') || 'Genre TBA'}</span>
                    <span>{movie.year}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredMovies.length === 0 && (
            <div className="empty-state">
              No movies found. Try another search.
            </div>
          )}

        </section>

        {/* BOTTOM BANNER */}
        <section id="about" className="experience-banner">
          <span className="eyebrow">MORE THAN JUST A MOVIE</span>
          <h2>MAKE EVERY MOVIE NIGHT <span className="premium-gold">UNFORGETTABLE.</span></h2>
          <p>Your seat. Your story. Your cinematic experience.</p>
          <a href="#movies" className="gold-btn">Explore the Collection →</a>
        </section>

      </main>

      {/* FOOTER */}
      <footer>
  <a href="#" className="brand premium-gold">CINEBOOK</a>
  <p>© 2026 CineBook. Crafted for cinema lovers.</p>
  <span>THE ART OF CINEMA.</span>
</footer>
    </div>
  )
}

export default App

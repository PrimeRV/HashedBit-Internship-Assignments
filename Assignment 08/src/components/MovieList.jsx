import { useNavigate } from 'react-router-dom'
import movies from '../data/movies.js'

function MovieList() {
    const navigate = useNavigate()

    return (
        <div className="page">
            <header className="site-header">
                <h1>🎬 CineBook</h1>
                <p>Book your favourite movies</p>
            </header>

            <div className="movie-grid">
                {movies.map(movie => (
                    <div
                        key={movie.id}
                        className="movie-card"
                        onClick={() => navigate(`/movie/${movie.id}`)}
                    >
                        <img src={movie.poster} alt={movie.title} />
                        <div className="movie-card-title">{movie.title}</div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default MovieList

import { useParams, useNavigate } from 'react-router-dom'
import movies from '../data/movies.js'

function MovieDetails() {
    const { id } = useParams()
    const navigate = useNavigate()
    const movie = movies.find(m => m.id === parseInt(id))

    if (!movie) {
        return (
            <div className="page center">
                <p className="error-msg">Movie not found.</p>
                <button className="btn" onClick={() => navigate('/')}>Back to Movies</button>
            </div>
        )
    }

    return (
        <div className="page">
            <button className="btn btn-ghost back-btn" onClick={() => navigate('/')}>← Back</button>
            <div className="details-card">
                <img src={movie.poster} alt={movie.title} className="details-poster" />
                <div className="details-info">
                    <h2>{movie.title}</h2>
                    <p className="meta"><span>Genre</span>{movie.genre}</p>
                    <p className="meta"><span>Duration</span>{movie.duration}</p>
                    <p className="desc">{movie.description}</p>
                    <button className="btn btn-primary" onClick={() => navigate(`/book/${movie.id}`)}>
                        🎟 Book Seat
                    </button>
                </div>
            </div>
        </div>
    )
}

export default MovieDetails

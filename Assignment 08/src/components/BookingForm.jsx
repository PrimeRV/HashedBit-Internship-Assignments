import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import movies from '../data/movies.js'

function BookingForm({ setBooking }) {
    const { id } = useParams()
    const navigate = useNavigate()
    const movie = movies.find(m => m.id === parseInt(id))

    const [form, setForm] = useState({ name: '', email: '', mobile: '' })
    const [errors, setErrors] = useState({})

    if (!movie) {
        return (
            <div className="page center">
                <p className="error-msg">Movie not found.</p>
                <button className="btn" onClick={() => navigate('/')}>Back to Movies</button>
            </div>
        )
    }

    const validate = () => {
        const e = {}
        if (!form.name.trim()) e.name = 'Name is required.'
        if (!form.email.trim()) {
            e.email = 'Email is required.'
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
            e.email = 'Enter a valid email address.'
        }
        if (!form.mobile.trim()) {
            e.mobile = 'Mobile number is required.'
        } else if (!/^[6-9]\d{9}$/.test(form.mobile)) {
            e.mobile = 'Enter a valid 10-digit Indian mobile number.'
        }
        return e
    }

    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
        setErrors(prev => ({ ...prev, [e.target.name]: '' }))
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        const e2 = validate()
        if (Object.keys(e2).length > 0) { setErrors(e2); return }

        const bookingId = 'BK' + Math.random().toString(36).substring(2, 8).toUpperCase()
        setBooking({ ...form, movie: movie.title, bookingId })
        navigate('/confirmation')
    }

    return (
        <div className="page">
            <button className="btn btn-ghost back-btn" onClick={() => navigate(`/movie/${movie.id}`)}>← Back</button>
            <div className="form-card">
                <h2>Book Seat</h2>
                <p className="form-movie-name">🎬 {movie.title}</p>

                <form onSubmit={handleSubmit} noValidate>
                    <div className="field">
                        <label>Name</label>
                        <input
                            type="text"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                            placeholder="Enter your full name"
                        />
                        {errors.name && <span className="field-error">{errors.name}</span>}
                    </div>

                    <div className="field">
                        <label>Email</label>
                        <input
                            type="email"
                            name="email"
                            value={form.email}
                            onChange={handleChange}
                            placeholder="Enter your email"
                        />
                        {errors.email && <span className="field-error">{errors.email}</span>}
                    </div>

                    <div className="field">
                        <label>Mobile Number</label>
                        <input
                            type="tel"
                            name="mobile"
                            value={form.mobile}
                            onChange={handleChange}
                            placeholder="Enter 10-digit mobile number"
                            maxLength={10}
                        />
                        {errors.mobile && <span className="field-error">{errors.mobile}</span>}
                    </div>

                    <button type="submit" className="btn btn-primary full-width">Confirm Booking</button>
                </form>
            </div>
        </div>
    )
}

export default BookingForm

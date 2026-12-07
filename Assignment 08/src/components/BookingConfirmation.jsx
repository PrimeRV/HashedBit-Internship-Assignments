import { useNavigate } from 'react-router-dom'

function BookingConfirmation({ booking }) {
    const navigate = useNavigate()

    if (!booking) {
        return (
            <div className="page center">
                <p className="error-msg">No booking found. Please start from the movie list.</p>
                <button className="btn btn-primary" onClick={() => navigate('/')}>Back to Movies</button>
            </div>
        )
    }

    return (
        <div className="page center">
            <div className="confirmation-card">
                <div className="success-icon">✅</div>
                <h2>Your Seat Has Been Booked!</h2>

                <div className="booking-details">
                    <div className="booking-row">
                        <span>Booking ID</span>
                        <strong>{booking.bookingId}</strong>
                    </div>
                    <div className="booking-row">
                        <span>Movie</span>
                        <strong>{booking.movie}</strong>
                    </div>
                    <div className="booking-row">
                        <span>Name</span>
                        <strong>{booking.name}</strong>
                    </div>
                    <div className="booking-row">
                        <span>Email</span>
                        <strong>{booking.email}</strong>
                    </div>
                    <div className="booking-row">
                        <span>Mobile</span>
                        <strong>{booking.mobile}</strong>
                    </div>
                </div>

                <button className="btn btn-primary" onClick={() => navigate('/')}>
                    🎬 Back to Movies
                </button>
            </div>
        </div>
    )
}

export default BookingConfirmation

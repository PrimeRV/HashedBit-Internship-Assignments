import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import MovieList from './components/MovieList.jsx'
import MovieDetails from './components/MovieDetails.jsx'
import BookingForm from './components/BookingForm.jsx'
import BookingConfirmation from './components/BookingConfirmation.jsx'

function App() {
    const [booking, setBooking] = useState(null)

    return (
        <Routes>
            <Route path="/" element={<MovieList />} />
            <Route path="/movie/:id" element={<MovieDetails />} />
            <Route path="/book/:id" element={<BookingForm setBooking={setBooking} />} />
            <Route path="/confirmation" element={<BookingConfirmation booking={booking} />} />
        </Routes>
    )
}

export default App

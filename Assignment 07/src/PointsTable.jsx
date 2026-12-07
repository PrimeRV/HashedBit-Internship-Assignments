import { useState, useEffect } from 'react'

const API_URL = 'https://raw.githubusercontent.com/FreSauce/json-ipl/master/db.json'

function PointsTable() {
    const [teams, setTeams] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    useEffect(() => {
        fetch(API_URL)
            .then(res => {
                if (!res.ok) throw new Error(`Request failed with status ${res.status}`)
                return res.json()
            })
            .then(json => {
                const data = json.data ?? json
                const sorted = [...data].sort((a, b) => a.NRR - b.NRR)
                setTeams(sorted)
            })
            .catch(err => setError(err.message))
            .finally(() => setLoading(false))
    }, [])

    if (loading) return <p className="status">Loading IPL 2022 Points Table...</p>
    if (error)   return <p className="status error">Error: {error}</p>

    return (
        <div className="container">
            <h1>IPL 2022 Points Table</h1>
            <p className="subtitle">Sorted by Net Run Rate (ascending)</p>
            <div className="table-wrapper">
                <table>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Team</th>
                            <th>M</th>
                            <th>W</th>
                            <th>L</th>
                            <th>T</th>
                            <th>NR</th>
                            <th>Pts</th>
                            <th>NRR</th>
                        </tr>
                    </thead>
                    <tbody>
                        {teams.map((team, index) => (
                            <tr key={team.Team}>
                                <td>{index + 1}</td>
                                <td className="team-name">{team.Team}</td>
                                <td>{team.Played}</td>
                                <td>{team.Won}</td>
                                <td>{team.Lost}</td>
                                <td>{team.Tied}</td>
                                <td>{team.NR}</td>
                                <td><strong>{team.Points}</strong></td>
                                <td className={team.NRR >= 0 ? 'nrr-pos' : 'nrr-neg'}>
                                    {team.NRR >= 0 ? '+' : ''}{team.NRR}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default PointsTable

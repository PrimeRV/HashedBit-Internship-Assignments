import { useState } from 'react'

function TodoList() {
    const [input, setInput] = useState('')
    const [tasks, setTasks] = useState([])
    const [error, setError] = useState('')

    const addTask = () => {
        const trimmed = input.trim()

        if (!trimmed) {
            setError('Task cannot be empty.')
            return
        }

        if (tasks.some(t => t.text.toLowerCase() === trimmed.toLowerCase())) {
            setError('Task already exists.')
            return
        }

        setTasks(prev =>
            [...prev, { id: Date.now(), text: trimmed }]
                .sort((a, b) => a.text.localeCompare(b.text))
        )
        setInput('')
        setError('')
    }

    const deleteTask = (id) => {
        setTasks(prev => prev.filter(t => t.id !== id))
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') addTask()
    }

    return (
        <div style={{ maxWidth: '480px', margin: '40px auto', fontFamily: 'sans-serif', padding: '0 16px' }}>
            <h1>Todo List</h1>

            <div style={{ display: 'flex', gap: '8px', marginTop: '16px' }}>
                <input
                    type="text"
                    value={input}
                    onChange={(e) => { setInput(e.target.value); setError('') }}
                    onKeyDown={handleKeyDown}
                    placeholder="Enter a new task..."
                    style={{ flex: 1, padding: '8px', fontSize: '1rem' }}
                />
                <button onClick={addTask} style={{ padding: '8px 16px', fontSize: '1rem', cursor: 'pointer' }}>
                    Add
                </button>
            </div>

            {error && (
                <p style={{ color: 'red', marginTop: '6px', fontSize: '0.9rem' }}>{error}</p>
            )}

            {tasks.length === 0 ? (
                <p style={{ marginTop: '24px', color: '#888' }}>No tasks yet. Add one above!</p>
            ) : (
                <ul style={{ listStyle: 'none', padding: 0, marginTop: '20px' }}>
                    {tasks.map((task, index) => (
                        <li
                            key={task.id}
                            style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                padding: '10px 12px',
                                marginBottom: '8px',
                                border: '1px solid #ddd',
                                borderRadius: '6px',
                            }}
                        >
                            <span>{index + 1}. {task.text}</span>
                            <button
                                onClick={() => deleteTask(task.id)}
                                style={{ cursor: 'pointer', color: 'red', background: 'none', border: 'none', fontSize: '0.9rem' }}
                            >
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            )}

            {tasks.length > 0 && (
                <p style={{ fontSize: '0.85rem', color: '#888' }}>{tasks.length} task{tasks.length > 1 ? 's' : ''} total</p>
            )}
        </div>
    )
}

export default TodoList

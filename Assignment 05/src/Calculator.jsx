import { useState } from 'react'

function Calculator() {
    const [num1, setNum1] = useState('')
    const [num2, setNum2] = useState('')
    const [result, setResult] = useState(null)

    const calculate = (operator) => {
        if (num1 === '' || num2 === '') {
            setResult('Please enter both numbers.')
            return
        }

        const a = parseFloat(num1)
        const b = parseFloat(num2)

        if (isNaN(a) || isNaN(b)) {
            setResult('Invalid input. Please enter valid numbers.')
            return
        }

        switch (operator) {
            case '+': setResult(a + b); break
            case '-': setResult(a - b); break
            case '*': setResult(a * b); break
            case '/':
                if (b === 0) {
                    setResult('Error: Division by zero is not allowed.')
                } else {
                    setResult(a / b)
                }
                break
        }
    }

    return (
        <div className="calculator">
            <h1>React Calculator</h1>

            <div className="inputs">
                <div className="input-group">
                    <label>First Number</label>
                    <input
                        type="number"
                        value={num1}
                        onChange={(e) => setNum1(e.target.value)}
                        placeholder="Enter first number"
                    />
                </div>
                <div className="input-group">
                    <label>Second Number</label>
                    <input
                        type="number"
                        value={num2}
                        onChange={(e) => setNum2(e.target.value)}
                        placeholder="Enter second number"
                    />
                </div>
            </div>

            <div className="buttons">
                <button onClick={() => calculate('+')}>+ Add</button>
                <button onClick={() => calculate('-')}>− Subtract</button>
                <button onClick={() => calculate('*')}>× Multiply</button>
                <button onClick={() => calculate('/')}>÷ Divide</button>
            </div>

            {result !== null && (
                <div className="output">
                    <span>Result</span>
                    <p>{result}</p>
                </div>
            )}
        </div>
    )
}

export default Calculator

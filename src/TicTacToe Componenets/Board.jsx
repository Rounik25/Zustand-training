import { calculateWinner, calculateTurn, calculateStatus } from "./calculate"
import { Square } from "./Square"

export function Board({ xIsNext, squares, onPlay }){
    const winner = calculateWinner(squares)
    const turns = calculateTurn(squares)
    const player = xIsNext ? 'X' : 'O'
    const status = calculateStatus (winner, turns, player)

    function handleClick(i) {
        if ( squares[i] || winner ) return
        const nextSquares = squares.slice()
        nextSquares[i] = player
        onPlay(nextSquares)
    }

    return (
        <>
            <div style={{
                fontSize: "20pt",
                marginBottom: '0.5rem'
            }}>{status}</div>
            <div 
                style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(3, 1fr)',
                    gridTemplateRows: 'repeat(3, 1fr)',
                    width: 'calc(3 * 5rem)',
                    height: 'calc(3 * 5rem)',
                    border: '5px solid #999',
                    fontSize: "20pt"
                }}
            >
                {squares.map((_, i) => (
                    <Square
                        key={`square-${i}`}
                        value={squares[i]}
                        onSquareClick={() => handleClick(i)}
                    />
                ))}
            </div>
        </>
    )
}
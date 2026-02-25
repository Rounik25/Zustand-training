import { Board } from "./Board";
import { useGameStore } from "./gameStore";

export function Game() {
    const history = useGameStore((state) => state.history)
    const setHistory = useGameStore((state) => state.setHistory)
    const currentMove = useGameStore((state) => state.currentMove)
    const setCurrentMove = useGameStore((state) => state.setCurrentMove)
    const xIsNext = currentMove % 2 === 0
    const currentSquares = history [currentMove]

    function handlePlay(nextSquares){
        const nextHistory = [...history.slice(0, currentMove + 1), nextSquares]
        setHistory(nextHistory)
        setCurrentMove(nextHistory.length-1)
    }

    function jumpTo(nextMove){
        setCurrentMove(nextMove)
    }

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'row',
                fontFamily: 'monospace',
                height: '100vh',
                justifyContent: 'center',
                alignItems: 'center',
                fontSize: '20pt,'
            }}
        >
            <div>
                <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
            </div>
            <div style={{
                display: "flex",
                height: "60vh",
                marginLeft: '2.5rem',
                fontSize: '20pt',
            }}>
                <ol>
                    {history.map((_,historyIndex)=>{
                        const description = 
                            historyIndex > 0
                            ? `Go to move #${historyIndex}`
                            : 'Go to game start'
                        
                        return(
                            <li
                                style={{
                                    fontSize: "20pt"
                                }} 
                                key={historyIndex}
                            >
                                <button 
                                    style={{
                                        fontSize: "20pt",
                                        margin: "2px"
                                    }}
                                    onClick={() => jumpTo(historyIndex)}
                                >
                                    {description}
                                </button>
                            </li>
                        )
                    })}
                </ol>
            </div>
        </div>
    )
    
}
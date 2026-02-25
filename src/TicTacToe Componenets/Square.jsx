export function Square ({ value, onSquareClick }){
    return (
        <button
            style={{
                display: "inline-flex",
                alignItems: 'center',
                justifyContent: 'center',
                padding: 0,
                backgroundColor: value === 'X' ? '#000' : "#d5d5d5",
                color: value === 'X' ? '#d5d5d5' : '#000',
                border: '1px solid #999',
                outline: 0,
                borderRadius: 0,
                fontSize: '20pt',
                fontWeight: 'bold',
            }}      
            onClick={onSquareClick}
        >
            {value}
        </button>
    )
}
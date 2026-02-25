import { Link } from "react-router";

export function HomePage() {
    return (
        <div style={{
            display: 'flex',
            gap: "10rem",
            height: "100vh",
            justifyContent: "center",
            alignItems: "center",
            fontSize: "30pt",
            backgroundColor: "black",
            
        }}>
            <Link style={{
                color : "#f89b2a"
            }} to="/ticTacToe">
                Tic Tac Toe
            </Link>
            <Link style={{
                color : "#f89b2a"
            }} to="/movingDot">
                Moving Dot
            </Link>
        </div>
    );
}
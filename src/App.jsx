import MovingDot from './components/MovingDot';
import { Game } from './TicTacToe Componenets/Game';
import { HomePage } from './HomePage';
import { Routes, Route } from 'react-router';

function App() {
  return (
    <>
      <Routes>
        <Route path='/' element={<HomePage />} ></Route>
        <Route path='ticTacToe' element={<Game />} ></Route>
        <Route path='movingDot' element={<MovingDot />} ></Route>
      </Routes>
    </>
  )
}

export default App

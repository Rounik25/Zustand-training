import { create } from 'zustand'


const useStore = create()(() => ({
    x: 0,
    y: 0,
}))

export default function MovingDot() {
  const coordinates = useStore();
  const setX = (nextY, nextX) => {
    useStore.setState({
        x: nextX,
        y: nextY
    })
  }
  const position = { y: coordinates.y, x: coordinates.x }

  return (
    <div
      onPointerMove={(e) => {
        setX(e.clientY,e.clientX)
      }}
      style={{
        position: 'relative',
        width: '100vw',
        height: '100vh',
        backgroundColor: '#000'
      }}
    >
      <div
        style={{
          position: 'absolute',
          backgroundColor: 'red',
          borderRadius: '50%',
          transform: `translate(${position.x}px, ${position.y}px)`,
          left: -30,
          top: -30,
          width: 50,
          height: 50,
        }}
      />
    </div>
  )
}
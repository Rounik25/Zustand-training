import { useBear } from "../store/useBear";

export function Controls() {
  const increasePopulation = useBear((state) => state.increasePopulation);
  const resetPopulation = useBear(state => state.removeAllBears);
  return (
    <>
      <button onClick={increasePopulation}>One up</button>
      <button onClick={resetPopulation}>Reset</button>
    </>
  )
}
import CupcakeCard from "./CupcakeCard";

function CupcakeList({
  cupcakes,
  selectedCupcake,
  setSelectedCupcake,
}) {
  return (
    <div className="grid">
      {cupcakes.map((cupcake) => (
        <CupcakeCard
  key={cupcake.id}
  cupcake={cupcake}
  selectedCupcake={selectedCupcake}
  setSelectedCupcake={setSelectedCupcake}
/>
      ))}
    </div>
  );
}

export default CupcakeList;
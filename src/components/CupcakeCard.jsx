function CupcakeCard({
  cupcake,
  selectedCupcake,
  setSelectedCupcake,
}) {
  return (
    <div
  className="card"
  onClick={() => setSelectedCupcake(cupcake)}
  style={{
    border:
      selectedCupcake.id === cupcake.id
        ? "3px solid #ff4d6d"
        : "3px solid transparent",
    cursor: "pointer",
  }}
>
      <img
        src={cupcake.image}
        alt={cupcake.name}
      />

      <h3>{cupcake.name}</h3>

      <p>{cupcake.flavor}</p>

      <h4>₹{cupcake.price}</h4>
    </div>
  );
}

export default CupcakeCard;
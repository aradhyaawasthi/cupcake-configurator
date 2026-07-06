import { useState, useEffect } from "react";

function Configurator({ selectedCupcake }) {
  const [name, setName] = useState("");
  const [flavor, setFlavor] = useState("Chocolate");
  const [quantity, setQuantity] = useState(1);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
const [success, setSuccess] = useState("");
const [error, setError] = useState("");
useEffect(() => {
  console.log("[Analytics] Cupcake Configurator Loaded");
}, []);

  const handleSubmit = (e) => {
  e.preventDefault();

  setError("");
  setSuccess("");

  const safeName = name.replace(/[<>]/g, "");
  const safeNotes = notes.replace(/[<>]/g, "");

  if (safeName.trim() === "") {
    setError("Please enter your name.");
    return;
  }

  setLoading(true);

  console.log("[Analytics] Cupcake Configured");

  setTimeout(() => {
    setLoading(false);

    setSuccess(
  `Thank you ${safeName}! Your ${selectedCupcake.name} (${quantity}) has been configured successfully..${safeNotes ? ` Notes: ${safeNotes}` : ""}`
);

    setName("");
    setFlavor("Chocolate");
    setQuantity(1);
    setNotes("");

  }, 1500);
};

  return (
    <div className="configurator">
      <h2>Customize Your Cupcake</h2>
      <p
  style={{
    marginBottom: "20px",
    color: "#ff4d6d",
    fontWeight: "bold",
  }}
>
  Selected Cupcake: {selectedCupcake.name}
</p>
      {error && (
  <p className="error">
    {error}
  </p>
)}

{success && (
  <p className="success">
    {success}
  </p>
)}

      <form onSubmit={handleSubmit}>

        <label>Name</label>
        <input
          type="text"
          aria-label="Customer Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Flavor</label>
        <select
          aria-label="Cupcake Flavor"
          value={flavor}
          onChange={(e) => setFlavor(e.target.value)}
        >
          <option>Chocolate</option>
          <option>Vanilla</option>
          <option>Strawberry</option>
        </select>

        <label>Quantity</label>
        <input
          type="number"
          min="1"
          max="10"
          aria-label="Quantity"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
        />

        <label>Special Notes</label>
        <textarea
          rows="4"
          aria-label="Special Notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        ></textarea>

        <button
  type="submit"
  disabled={loading}
>
  {loading ? "Configuring..." : "Configure Cupcake"}
</button>

      </form>
    </div>
  );
}

export default Configurator;
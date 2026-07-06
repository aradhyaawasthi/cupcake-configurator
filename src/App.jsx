import { useState } from "react";
import Header from "./components/Header";
import CupcakeList from "./components/CupcakeList";
import Configurator from "./components/Configurator";
import cupcakes from "./data/cupcakes";
import EmptyState from "./components/EmptyState";

function App() {
  const [selectedCupcake, setSelectedCupcake] = useState(cupcakes[0]);
  const [search, setSearch] = useState("");
  const filteredCupcakes = cupcakes.filter((cupcake) =>
  cupcake.name.toLowerCase().includes(search.toLowerCase())
);
  return (
    <div className="container">

      <Header />
      <input
  type="text"
  placeholder="Search Cupcakes..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
  aria-label="Search Cupcakes"
  className="search"
/>

      {filteredCupcakes.length === 0 ? (
  <EmptyState />
) : (
  <CupcakeList
    cupcakes={filteredCupcakes}
    selectedCupcake={selectedCupcake}
    setSelectedCupcake={setSelectedCupcake}
  />
)}

    {filteredCupcakes.length > 0 && (
  <Configurator selectedCupcake={selectedCupcake} />
)}

    </div>
  );
}

export default App;
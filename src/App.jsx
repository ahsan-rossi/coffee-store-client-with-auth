import { Link, useLoaderData } from "react-router-dom";
import CoffeeCard from "./components/CoffeeCard";
import { useState } from "react";
import { IoMdAdd } from "react-icons/io";

function App() {
  const allCoffee = useLoaderData();
  const [coffees, setCoffees] = useState(allCoffee);

  return (
    <>
      <h1 className="text-amber-700 text-5xl font-bold text-center mt-30">
        Total Coffee : {allCoffee.length}
      </h1>
      <div className="text-center mt-10">
        {" "}
        <Link
          to={`/addCoffee`}
          className="btn mt-6 bg-[#E3B577] border-none text-black hover:bg-[#d1a15f]"
        >
          <IoMdAdd /> Add Coffee
        </Link>
      </div>
      <div className="m-30 md:grid grid-cols-2 gap-20">
        {coffees.map((coffee) => (
          <CoffeeCard
            key={coffee._id}
            coffee={coffee}
            coffees={coffees}
            setCoffees={setCoffees}
          ></CoffeeCard>
        ))}
      </div>
    </>
  );
}

export default App;

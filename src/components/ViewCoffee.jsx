import { Link, useLoaderData } from "react-router-dom";

const ViewCoffee = () => {
  const loadedCoffee = useLoaderData();
  const { _id, name, quantity, suppleir, taste, category, details, photo } =
    loadedCoffee;
  return (
    <div className="min-h-screen bg-base-200 py-10">
      <div className="w-11/12 mx-auto px-4">
        {/* Back Link */}
        <Link to="/" className="flex items-center gap-2 mb-6 font-medium">
          ← Back to home
        </Link>
        <div className="card card-side bg-base-100 shadow-sm p-6">
          <figure>
            <img className="w-[500px] p-10" src={photo} alt="Movie" />
          </figure>
          <div className="flex justify-between p-20  w-full mr-2">
            <div className="mt-3">
              <h2 className="card-title text-6xl font-bold mb-10">
                {name}
              </h2>
              <p>{quantity}</p>
              <p>{suppleir}</p>
              <p>{category}</p>
              <p>{taste}</p>
              <p>{details}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewCoffee;


import { Link } from "react-router-dom";
import Swal from "sweetalert2";

const CoffeeCard = ({ coffee, coffees, setCoffees }) => {
    
  const { _id, name, quantity, suppleir, taste, category, details, photo } =
    coffee;

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`http://localhost:5000/coffee/${id}`, {
            method: 'DELETE'
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount > 0) {
              Swal.fire({
                title: "Deleted!",
                text: "Coffee has been deleted.",
                icon: "success",
              });
              const remaining = coffees.filter(element => element._id != id);
              setCoffees(remaining);
            }
          });
      }
    });
  };

  return (
    <div className="card card-side bg-base-100 shadow-sm p-6">
      <figure>
        <img src={photo} alt="Movie" />
      </figure>
      <div className="flex justify-between p-5  w-full mr-2">
        <div className="mt-3">
          <h2 className="card-title">
            {name}: {quantity}
          </h2>
          <p>{suppleir}</p>
          <p>{category}</p>
          <p>{taste}</p>
          <p>{details}</p>
        </div>

        <div className="card-actions">
          <div className="flex flex-col space-y-5">
            <Link to={`/coffee/view/${_id}`} className="btn btn-primary">
              View
            </Link>
            <Link to={`/coffee/${_id}`} className="btn btn-warning">
              Update
            </Link>
            <button onClick={()=>handleDelete(_id)} className="btn btn-error">Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoffeeCard;

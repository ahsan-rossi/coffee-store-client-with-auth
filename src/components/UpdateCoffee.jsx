import { Link, useLoaderData } from "react-router-dom";
import Swal from "sweetalert2";


const UpdateCoffee = () => {

    const coffee = useLoaderData();
     const {
      _id,
      name,
      quantity,
      suppleir,
      taste,
      category,
      details,
      photo,
    } = coffee;

    console.log("frttt",coffee)

      const handleUpdateCoffee = (e) => {
        e.preventDefault();
    
        const form = e.target;
    
        const name = form.name.value;
        const quantity = form.quantity.value;
        const suppleir = form.suppleir.value;
        const taste = form.taste.value;
        const category = form.category.value;
        const details = form.details.value;
        const photo = form.photo.value;
    
        const newCoffee = {
          name,
          quantity,
          suppleir,
          taste,
          category,
          details,
          photo,
        };
        console.log(newCoffee);
    
        fetch(`http://localhost:5000/coffee/${_id}`, {
          method: "PUT",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify(newCoffee),
        })
          .then((res) => res.json())
          .then((data) => {
            console.log(data);
            if (data.modifiedCount) {
              Swal.fire({
                title: "Success!",
                text: "Data Updated",
                icon: "success",
                confirmButtonText: "Cool",
              });
            }
          });
      };

   

    return (
           <div className="min-h-screen bg-base-200 py-10">
      <div className="max-w-6xl mx-auto px-4">
        {/* Back Link */}
        <Link to="/" className="flex items-center gap-2 mb-6 font-medium">
          ← Back to home
        </Link>

        {/* Form Card */}
        <div className="bg-[#F4F3F0] rounded-lg p-10">
          {/* Title */}
          <h2 className="text-3xl font-semibold text-center mb-4">
            Update Coffee
          </h2>

          {/* Description */}
          <p className="text-center text-gray-600 max-w-3xl mx-auto mb-10 text-sm">
            It is a long established fact that a reader will be distracted by
            the readable content of a page when looking at its layout. The point
            of using Lorem Ipsum is that it has a more-or-less normal
            distribution of letters, as opposed to using Content here.
          </p>

          {/* Form */}
          <form
            onSubmit={handleUpdateCoffee}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {/* Name */}
            <div>
              <label className="label font-medium">Name</label>
              <input
                name="name"
                defaultValue={name}
                type="text"
                placeholder="Enter coffee name"
                className="input input-bordered w-full"
              />
            </div>

            {/* Chef */}
            <div>
              <label className="label font-medium">Quantity</label>
              <input
                name="quantity"
                defaultValue={quantity}
                type="text"
                placeholder="Enter coffee quantity"
                className="input input-bordered w-full"
              />
            </div>

            {/* Supplier */}
            <div>
              <label className="label font-medium">Supplier</label>
              <input
                name="suppleir"
                defaultValue={suppleir}
                type="text"
                placeholder="Enter coffee supplier"
                className="input input-bordered w-full"
              />
            </div>

            {/* Taste */}
            <div>
              <label className="label font-medium">Taste</label>
              <input
                name="taste"
                defaultValue={taste}
                type="text"
                placeholder="Enter coffee taste"
                className="input input-bordered w-full"
              />
            </div>

            {/* Category */}
            <div>
              <label className="label font-medium">Category</label>
              <input
                name="category"
                defaultValue={category}
                type="text"
                placeholder="Enter coffee category"
                className="input input-bordered w-full"
              />
            </div>

            {/* Details */}
            <div>
              <label className="label font-medium">Details</label>
              <input
                name="details"
                defaultValue={details}
                type="text"
                placeholder="Enter coffee details"
                className="input input-bordered w-full"
              />
            </div>

            {/* Photo URL */}
            <div className="md:col-span-2">
              <label className="label font-medium">Photo</label>
              <input
                name="photo"
                defaultValue={photo}
                type="text"
                placeholder="Enter photo URL"
                className="input input-bordered w-full"
              />
            </div>

            {/* Button */}
            <div className="md:col-span-2 mt-4">
              <input
                type="submit"
                value="Update Coffee"
                className="btn w-full bg-[#D2B48C] border border-black text-black hover:bg-[#c7a77a]"
              />
            </div>
          </form>
        </div>
      </div>
    </div>
    );
};

export default UpdateCoffee;
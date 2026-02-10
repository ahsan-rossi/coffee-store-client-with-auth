import React, { useContext } from "react";
import { AuthContext } from "../provider/AuthProvider";
import Swal from "sweetalert2";

const SignUp = () => {
  const { userSignIn } = useContext(AuthContext);

  const handleOnSubmit = (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    console.log(email, password);

    userSignIn(email, password)
      .then((result) => {
        console.log(result);

        const lastSignInTime = result?.user?.metadata?.lastSignInTime;

        const user = { email, lastSignInTime };

        console.log("user", JSON.stringify(user))

        fetch("http://localhost:5000/users", {
          method: "PATCH",
          headers: {
            "content-type": "application/json",
          },
          body: JSON.stringify(user),
        })
          .then((res) => res.json())
          .then((data) => {
            console.log(data);
            if (data.modifiedCount) {
              Swal.fire({
                title: "Success!",
                text: "Data Saved",
                icon: "success",
                confirmButtonText: "Ok",
              });
            }
          })
          .catch((err) => {
            console.log(err);
          });
      })
      .catch((error) => {
        console.log(error);
      });
  };

  return (
    <div className="flex justify-center items-center mt-20 p-20">
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
        <legend className="fieldset-legend">Sign In</legend>
        <form onSubmit={handleOnSubmit}>
          <label className="label">Email</label>
          <input
            type="email"
            name="email"
            className="input"
            placeholder="Email"
          />

          <label className="label">Password</label>
          <input
            type="password"
            name="password"
            className="input"
            placeholder="Password"
          />

          <button type="submit" className="btn btn-neutral mt-4">
            Sign In
          </button>
        </form>
      </fieldset>
    </div>
  );
};

export default SignUp;

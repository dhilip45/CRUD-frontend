import React, { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../api";

export default function EditUser() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [user, setUser] = React.useState({
    name: "",
    username: "",
    email: "",
  });

  const { name, username, email } = user;

  const onInputChange = (e) => {
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const loadUser = async () => {
    try {
      const result = await API.get(`/user/${id}`);
      setUser(result.data);
    } catch (error) {
      toast.error("Failed to load user!");
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.put(`/user/${id}`, user);
      toast.success("User Updated Successfully!");
      navigate("/");
    } catch (error) {
      if (error.response && error.response.status === 409) {
        toast.error("Email already exists!");
      } else {
        toast.error("Update failed!");
      }
    }
  };

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="custom-card col-md-6 mx-auto">
          <h2 className="text-center mb-4 fw-bold text-primary">
            Edit User
          </h2>

          <form onSubmit={onSubmit}>
            <div className="mb-3">
              <label className="form-label fw-bold">Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter Your Name"
                name="name"
                value={name}
                onChange={onInputChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Username</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter Your Username"
                name="username"
                value={username}
                onChange={onInputChange}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label fw-bold">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter Your Email"
                name="email"
                value={email}
                onChange={onInputChange}
                required
              />
            </div>

            <div className="text-center">
              <button type="submit" className="btn btn-primary px-4">
                Update
              </button>

              <Link className="btn btn-outline-danger mx-3 px-4" to="/">
                Cancel
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import API from "../api";

export default function ViewUser() {
  const [user, setUser] = useState({
    name: "",
    username: "",
    email: "",
  });

  const { id } = useParams();

  const loadUser = async () => {
    try {
      const result = await API.get(`/user/${id}`);
      setUser(result.data);
    } catch (error) {
      toast.error("Failed to load user details!");
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="custom-card col-md-6 mx-auto">
          <h2 className="text-center mb-4 fw-bold text-primary">
            User Details
          </h2>

          <div className="card shadow-sm">
            <div className="card-body">
              <p>
                <strong>ID:</strong> {user.id}
              </p>
              <p>
                <strong>Name:</strong> {user.name}
              </p>
              <p>
                <strong>Username:</strong> {user.username}
              </p>
              <p>
                <strong>Email:</strong> {user.email}
              </p>
            </div>
          </div>

          <div className="text-center mt-4">
            <Link className="btn btn-primary px-4" to="/">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

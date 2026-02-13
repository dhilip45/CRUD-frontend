import axios from "axios";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function ViewUser() {
  const [user, setUser] = useState({
    name: "",
    username: "",
    email: "",
  });

  const { id } = useParams();

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    const result = await axios.get(`http://localhost:8080/api/user/${id}`);
    setUser(result.data);
  };

  return (
    <div className="container">
      <div className="row">
        <div className="col-md-6 offset-md-3 border rounded p-4 mt-2 shadow">
          <h2 className="text-center m-4">User Details</h2>

          <div className="card">
            <div className="card-header">
              Details of user id : {user.id}
              <ul className="list-group list-group-flush mt-3">
                <li className="list-group-item py-3 d-flex">
                  <div style={{ width: "70px", fontWeight: "600" }}>Name :</div>
                  <div>{user.name}</div>
                </li>

                <li className="list-group-item py-3 d-flex">
                  <div style={{ width: "90px", fontWeight: "600" }}>
                    Username :
                  </div>
                  <div>{user.username}</div>
                </li>

                <li className="list-group-item py-3 d-flex">
                  <div style={{ width: "70px", fontWeight: "600" }}>
                    Email :
                  </div>
                  <div>{user.email}</div>
                </li>
              </ul>
            </div>
          </div>
          <Link className="btn btn-primary my-2" to={"/"}>
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}

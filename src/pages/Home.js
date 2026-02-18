import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState("name");
  const [direction, setDirection] = useState("asc");

  // ============================
  // Load Users with Pagination
  // ============================
  const loadUsers = async () => {
    try {
      const result = await axios.get(
        `http://localhost:8080/api/users?page=${page}&size=5`,
      );
      setUsers(result.data.content);
      setTotalPages(result.data.totalPages);
    } catch (error) {
      toast.error("Failed to load users");
    }
  };

  useEffect(() => {
    loadUsers();
  }, [page]);

  // ============================
  // Search Users
  // ============================
  const searchUsers = async () => {
    try {
      if (search.trim() === "") {
        setPage(0);
        loadUsers();
        return;
      }

      const result = await axios.get(
        `http://localhost:8080/api/users/search?name=${search}`,
      );

      setUsers(result.data);
      setTotalPages(1);
      setPage(0);
    } catch (error) {
      toast.error("Search failed");
    }
  };

  // ============================
  // Sort Users
  // ============================
  const sortUsers = async () => {
    try {
      const result = await axios.get(
        `http://localhost:8080/api/users/sorted?field=${sortField}&direction=${direction}`,
      );

      setUsers(result.data);
      setTotalPages(1);
      setPage(0);
    } catch (error) {
      toast.error("Sort failed");
    }
  };

  // ============================
  // Delete User
  // ============================
  const deleteUser = async (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await axios.delete(`http://localhost:8080/api/user/${id}`);
        toast.success("User deleted successfully!");
        loadUsers();
      } catch (error) {
        toast.error("Delete failed!");
      }
    }
  };

  return (
    <div className="page-wrapper">
      <div className="container">
        <div className="custom-card">
          <h3 className="text-center mb-4 fw-bold text-primary">
            User Management System
          </h3>

          {/* 🔍 Search */}
          <div className="d-flex mb-3">
            <input
              type="text"
              className="form-control me-2"
              placeholder="Search by name..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <button className="btn btn-primary fw-bold" onClick={searchUsers}>
              Search
            </button>
          </div>

          {/* 🔄 Sorting */}
          <div className="d-flex mb-3">
            <select
              className="form-select me-2"
              value={sortField}
              onChange={(e) => setSortField(e.target.value)}
            >
              <option value="name">Name</option>
              <option value="username">Username</option>
              <option value="email">Email</option>
            </select>

            <select
              className="form-select me-2"
              value={direction}
              onChange={(e) => setDirection(e.target.value)}
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>

            <button className="btn btn-secondary fw-bold" onClick={sortUsers}>
              Sort
            </button>
          </div>

          {/* 📋 Table */}
          <div className="py-3">
            <table className="table table-hover border shadow-sm">
              <thead>
                <tr>
                  <th>S.N</th>
                  <th>Name</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {users.length > 0 ? (
                  users.map((user, index) => (
                    <tr key={user.id}>
                      <th>{page * 5 + index + 1}</th>
                      <td>{user.name}</td>
                      <td>{user.username}</td>
                      <td>{user.email}</td>
                      <td>
                        <Link
                          className="btn btn-primary btn-sm mx-1"
                          to={`/viewuser/${user.id}`}
                        >
                          View
                        </Link>

                        <Link
                          className="btn btn-outline-primary btn-sm mx-1"
                          to={`/edituser/${user.id}`}
                        >
                          Edit
                        </Link>

                        <button
                          className="btn btn-danger btn-sm mx-1"
                          onClick={() => deleteUser(user.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center">
                      No Users Found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="d-flex justify-content-center mt-3">
                <button
                  className="btn btn-secondary mx-2"
                  disabled={page === 0}
                  onClick={() => setPage(page - 1)}
                >
                  Prev
                </button>

                <span className="mt-2 fw-bold">
                  Page {page + 1} of {totalPages}
                </span>

                <button
                  className="btn btn-secondary mx-2"
                  disabled={page + 1 === totalPages}
                  onClick={() => setPage(page + 1)}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

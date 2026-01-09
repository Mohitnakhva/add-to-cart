import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Database.css";

const Database = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  // fetch users from db.json (json-server)
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("http://localhost:5000/users");
        setUsers(res.data);
      } catch (err) {
        console.error("Error fetching users:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  return (
    <div className="db-wrapper">
      <div className="db-card">
        <h2>📋 Registered Users</h2>

        {loading ? (
          <p>Loading...</p>
        ) : users.length > 0 ? (
          <table>
            <thead>
              <tr>       
                <th>ID</th>
                <th>👤 Name</th>
                <th>📧 Email</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.id}</td>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>No users found.</p>
        )}
      </div>
    </div>
  );
};

export default Database;

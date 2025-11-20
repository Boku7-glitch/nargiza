import { useState } from "react";
import { users as initialUsers } from "./data/data.js";
import './App.css';

function App() {
    const [users, setUsers] = useState(initialUsers);

    const handleDelete = (id) => {
        if (window.confirm("Are you sure you want to delete this user?")) {
            setUsers(users.filter(user => user.id !== id));
        }
    };

    const handleEdit = (id) => {
        const newUsers = users.map(user => {
            if (user.id === id) {
                const newStatus = user.status === "Active" ? "Inactive" : "Active";
                const newName = user.name + " ✏";
                return { ...user, status: newStatus, name: newName };
            }
            return user;
        });
        setUsers(newUsers);
    };

    const togglePromote = (id) => {
        const newUsers = users.map(user => {
            if (user.id === id) {
                return { ...user, promote: !user.promote };
            }
            return user;
        });
        setUsers(newUsers);
    };

    return (
        <div className="table-container">
            <table className="styled-table">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>USER</th>
                    <th>USER ROLE</th>
                    <th>STATUS</th>
                    <th>SOCIAL PROFILE</th>
                    <th>PROMOTE</th>
                    <th>RATING</th>
                    <th>LAST LOGIN</th>
                    <th>ACTIONS</th>
                </tr>
                </thead>

                <tbody>
                {users.map((user) => (
                    <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.name}</td>
                        <td>{user.role}</td>
                        <td>
                            <span className={`status-bullet ${user.status.toLowerCase()}`}></span>
                            {user.status}
                        </td>

                        <td>{user.social.join(", ")}</td>

                        <td>
                            <label className="switch">
                                <input
                                    type="checkbox"
                                    checked={user.promote}
                                    onChange={() => togglePromote(user.id)}
                                />
                                <span className="slider"></span>
                            </label>
                        </td>

                        <td>
                            <span className={`rating-arrow ${user.rating >= 4.5 ? 'up' : 'down'}`}></span>
                            {user.rating}
                        </td>

                        <td>{user.lastLogin}</td>
                        <td>
                            <button className="actions-btn edit-btn" onClick={() => handleEdit(user.id)}>Edit</button>
                            <button className="actions-btn delete-btn" onClick={() => handleDelete(user.id)}>Delete</button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default App;

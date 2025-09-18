import React, { useEffect, useState } from "react";
import UserCard from "./UserCard";

function App() {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch("https://jsonplaceholder.typicode.com/users");
                if (!response.ok) throw new Error("Failed to fetch users");
                const data = await response.json();
                setUsers(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, []);

    return (
        <div className="container mt-4">
            <h1 className="text-center mb-4">User Profiles</h1>

            {loading && (
                <div className="d-flex justify-content-center">
                    <div className="spinner-border text-primary" role="status">
                        <span className="sr-only">Loading...</span>
                    </div>
                </div>
            )}

            {error && <p className="text-danger text-center">{error}</p>}

            <div className="row">
                {!loading &&
                    !error &&
                    users.map((user) => (
                        <div key={user.id} className="col-md-4 mb-4">
                            <UserCard user={user} />
                        </div>
                    ))}
            </div>
        </div>
    );
}

export default App;
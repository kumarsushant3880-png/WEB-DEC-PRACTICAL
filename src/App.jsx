import { useState } from "react";

function App() {
    // This state stores heart status.
    // false means white heart, true means red heart.
    const [isLiked, setIsLiked] = useState(false);

    // This state stores API data.
    const [users, setUsers] = useState([]);

    // This state stores loading message.
    const [loading, setLoading] = useState(false);

    function handleLike() {
        setIsLiked(!isLiked);
    }

    function fetchUsers() {
        setLoading(true);

        fetch("https://jsonplaceholder.typicode.com/users")
            .then((response) => response.json())
            .then((data) => {
                setUsers(data);
                setLoading(false);
            });
    }

    return (
        <div className="container">
            <h1>Web Development Practical</h1>

            <h2>Question 1: Like Button</h2>

            <button className="heart-button" onClick={handleLike}>
                {isLiked ? "\u2764\uFE0F" : "\u{1F90D}"}
            </button>

            <h2>Question 2: Fetch Data from API</h2>

            <button onClick={fetchUsers}>Fetch Data</button>

            {loading && <p>Loading data...</p>}

            {users.map((user) => (
                <p key={user.id}>
                    <b>Name:</b> {user.name} <br />
                    <b>Email:</b> {user.email}
                </p>
            ))}
        </div>
    );
}

export default App;

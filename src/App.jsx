import { useState } from "react";

function App() {
    const [like, setLike] = useState(false);
    const [users, setUsers] = useState([]);

    function likeButton() {
        setLike(!like);
    }

    function fetchData() {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((response) => response.json())
            .then((data) => setUsers(data));
    }

    return (
        <div className="container">
            <h2>Like Button</h2>
            <button className={`like-button ${like ? "liked" : ""}`} onClick={likeButton}>
                {like ? "❤️ Liked" : "♡ Like"}
            </button>

            <h2>Fetch Data</h2>
            <button onClick={fetchData}>Get Data</button>

            <ul>
                {users.map((user) => (
                    <li key={user.id}>{user.name}</li>
                ))}
            </ul>
        </div>
    );
}

export default App;

import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user } = useAuth();
  const [userData, setUserData] = useState(null);
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      Promise.all([
        fetch("https://jsonplaceholder.typicode.com/users/1").then((r) =>
          r.json(),
        ),
        fetch(
          "https://jsonplaceholder.typicode.com/todos?userId=1&_limit=3",
        ).then((r) => r.json()),
      ])
        .then(([userResponse, todosResponse]) => {
          setUserData(userResponse);
          setTodos(todosResponse);
          setLoading(false);
        })
        .catch((err) => {
          setError(err.message);
          setLoading(false);
        });
    }, 5000);

    return () => clearTimeout(timer);
  }, []);
  

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Profile</h1>
      <p style={{ color: "#666", marginBottom: "30px" }}>
        This is another example of a protected route.
      </p>

      {loading && (
        <div style={{ padding: "20px", textAlign: "center", color: "#6b7280" }}>
          Loading profile data...
        </div>
      )}

      {error && (
        <div
          style={{
            padding: "15px",
            background: "#fee2e2",
            border: "1px solid #ef4444",
            borderRadius: "8px",
            color: "#dc2626",
            marginBottom: "20px",
          }}
        >
          <strong>Error:</strong> {error}
        </div>
      )}

      {!loading && !error && (
        <>
          <div
            style={{
              background: "#ffffff",
              padding: "25px",
              borderRadius: "8px",
              border: "1px solid #e5e7eb",
              maxWidth: "500px",
            }}
          >
            <h2 style={{ marginTop: 0, color: "#1f2937" }}>
              Account Information
            </h2>

            <div style={{ marginBottom: "20px" }}>
              <label
                style={{
                  display: "block",
                  fontWeight: "bold",
                  color: "#6b7280",
                  marginBottom: "5px",
                }}
              >
                Username:
              </label>
              <p style={{ margin: 0, fontSize: "18px", color: "#111827" }}>
                {user?.username}
              </p>
            </div>

            {user?.email && (
              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    fontWeight: "bold",
                    color: "#6b7280",
                    marginBottom: "5px",
                  }}
                >
                  Email:
                </label>
                <p style={{ margin: 0, fontSize: "18px", color: "#111827" }}>
                  {user.email}
                </p>
              </div>
            )}

            {userData?.name && (
              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    fontWeight: "bold",
                    color: "#6b7280",
                    marginBottom: "5px",
                  }}
                >
                  Full Name:
                </label>
                <p style={{ margin: 0, fontSize: "18px", color: "#111827" }}>
                  {userData.name}
                </p>
              </div>
            )}

            {userData?.phone && (
              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    fontWeight: "bold",
                    color: "#6b7280",
                    marginBottom: "5px",
                  }}
                >
                  Phone:
                </label>
                <p style={{ margin: 0, fontSize: "18px", color: "#111827" }}>
                  {userData.phone}
                </p>
              </div>
            )}

            {userData?.website && (
              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    fontWeight: "bold",
                    color: "#6b7280",
                    marginBottom: "5px",
                  }}
                >
                  Website:
                </label>
                <p style={{ margin: 0, fontSize: "18px", color: "#111827" }}>
                  {userData.website}
                </p>
              </div>
            )}

            {userData?.company && (
              <div style={{ marginBottom: "20px" }}>
                <label
                  style={{
                    display: "block",
                    fontWeight: "bold",
                    color: "#6b7280",
                    marginBottom: "5px",
                  }}
                >
                  Company:
                </label>
                <p style={{ margin: 0, fontSize: "18px", color: "#111827" }}>
                  {userData.company.name}
                </p>
              </div>
            )}

            <div
              style={{
                marginTop: "30px",
                paddingTop: "20px",
                borderTop: "1px solid #e5e7eb",
              }}
            >
              <p style={{ color: "#6b7280", fontSize: "14px", margin: 0 }}>
                Account Status:{" "}
                <span style={{ color: "#10b981", fontWeight: "bold" }}>
                  Active
                </span>
              </p>
            </div>
          </div>

          <div style={{ marginTop: "30px" }}>
            <h2>Your Tasks</h2>
            {todos.length > 0 && (
              <div
                style={{
                  background: "#ffffff",
                  padding: "20px",
                  borderRadius: "8px",
                  border: "1px solid #e5e7eb",
                }}
              >
                {todos.map((todo) => (
                  <div
                    key={todo.id}
                    style={{
                      padding: "10px 0",
                      borderBottom:
                        todo.id !== todos[todos.length - 1].id
                          ? "1px solid #f3f4f6"
                          : "none",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                      }}
                    >
                      <span style={{ fontSize: "18px" }}>
                        {todo.completed ? "✅" : "⬜"}
                      </span>
                      <span
                        style={{
                          color: todo.completed ? "#10b981" : "#111827",
                          textDecoration: todo.completed
                            ? "line-through"
                            : "none",
                        }}
                      >
                        {todo.title}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div
            style={{
              marginTop: "30px",
              padding: "15px",
              background: "#fef3c7",
              borderRadius: "8px",
            }}
          >
            <strong>Note:</strong> This profile data is fetched from the
            JSONPlaceholder API for demonstration purposes. Username/email comes
            from AuthContext.
          </div>
        </>
      )}
    </div>
  );
}

export default Profile;

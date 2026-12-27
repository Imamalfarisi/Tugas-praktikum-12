import { useState, useEffect } from "react";

function UserAPI() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Gagal mengambil data");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading)
    return <p className="state-message">Memuat data pengguna...</p>;
  if (error)
    return <p className="state-message error">Error: {error}</p>;

  return (
    <section className="api-layout">
      <header className="api-heading">
        <div>
          <span className="eyebrow">Integrasi API</span>
          <h1>Data pengguna</h1>
          <p>Contoh data yang diambil melalui JSONPlaceholder API.</p>
        </div>
        <span className="api-count">{users.length} pengguna</span>
      </header>
      <div className="api-grid">
        {users.map((user) => (
          <article className="api-card" key={user.id}>
            <div>
              <h3>{user.name}</h3>
              <p>{user.email}</p>
            </div>
            <span className="company-tag">{user.company.name}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default UserAPI;

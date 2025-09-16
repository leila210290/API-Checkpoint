import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function UserList() {
  const [users, setUsers] = useState([]);       // stocke la liste d'utilisateurs
  const [loading, setLoading] = useState(true); // indicateur de chargement
  const [error, setError] = useState(null);     // erreur éventuelle

  useEffect(() => {
    const controller = new AbortController(); // permet d'annuler la requête si le composant se démonte

    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users",
          { signal: controller.signal, timeout: 10000 } // timeout facultatif
        );
        setUsers(response.data); // on sauvegarde les données dans le state
      } catch (err) {
        // si la requête a été annulée, on ignore l'erreur
        if (err.code === "ERR_CANCELED") {
          return;
        }
        setError(err.message || "Une erreur est survenue");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();

    // cleanup : annule la requête si le composant se démonte
    return () => {
      controller.abort();
    };
  }, []); // [] -> l'effet s'exécute 1 seule fois au montage

  if (loading) return <div className="loader">Chargement...</div>;
  if (error) return <div className="error">Erreur : {error}</div>;

  return (
    <main className="user-list-container">
      <h2>Liste des utilisateurs</h2>
      <section className="cards">
        {users.map((user) => (
          <article key={user.id} className="card" aria-label={`Utilisateur ${user.name}`}>
            <h3>{user.name}</h3>
            <p><strong>Username:</strong> {user.username}</p>
            <p>
              <strong>Email:</strong>{" "}
              <a href={`mailto:${user.email}`}>{user.email}</a>
            </p>
            <p><strong>Ville:</strong> {user.address?.city}</p>
            <p><strong>Téléphone:</strong> <a href={`tel:${user.phone}`}>{user.phone}</a></p>
            <p><strong>Entreprise:</strong> {user.company?.name}</p>
            <p>
              <strong>Site:</strong>{" "}
              <a href={`http://${user.website}`} target="_blank" rel="noopener noreferrer">
                {user.website}
              </a>
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}

export default UserList;

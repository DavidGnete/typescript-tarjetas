// pages/dashboard.tsx
import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import { UserStore } from "./method/crud2";
import styles from "@/styles/Dashboard.module.css";

const store = new UserStore();

export default function Dashboard() {
  const router = useRouter();
  const [users, setUsers] = useState(store.list());
  const [newName, setNewName] = useState("");
  const [newEmail, setNewEmail] = useState("");

  // Proteger ruta: si no hay usuario en sessionStorage, devolver al login
  useEffect(() => {
    const loggedUser = sessionStorage.getItem("loggedUser");
    if (!loggedUser) {
      router.replace("/login");
    }
  }, [router]);

  function handleAdd() {
    if (!newName || !newEmail) return;
    if (users.some((u) => u.email === newEmail)) {
      alert("Este email ya existe");
      return;
    }
    store.create({
      id: Date.now(),
      name: newName,
      email: newEmail,
      password: "123",
    });
    setUsers(store.list());
    setNewName("");
    setNewEmail("");
  }

  function handleDelete(id: number) {
    store.remove(id);
    setUsers(store.list());
  }

  function handleUpdate(id: number) {
    const name = prompt("Nuevo nombre:");
    const email = prompt("Nuevo email:");
    if (email && name) {
      store.update(id, name, email);
      setUsers(store.list());
    }
  }

  function handleLogout() {
    sessionStorage.removeItem("loggedUser");
    router.push("/login");
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>Panel de Usuarios</h1>
        <button onClick={handleLogout} className={styles.logout}>
          Cerrar sesión
        </button>
      </div>

      <table className={styles.table}>
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>
                <button
                  onClick={() => handleUpdate(u.id)}
                  className={styles.edit}
                >
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(u.id)}
                  className={styles.delete}
                >
                  Eliminar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 className={styles.subtitle}>Agregar nuevo usuario</h2>
      <div className={styles.form}>
        <input
          placeholder="Nombre"
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
        />
        <input
          placeholder="Email"
          value={newEmail}
          onChange={(e) => setNewEmail(e.target.value)}
        />
        <button onClick={handleAdd} className={styles.add}>
          Agregar
        </button>
      </div>
    </div>
  );
}

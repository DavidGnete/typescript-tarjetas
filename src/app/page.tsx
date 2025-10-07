"use client"

import React, { useEffect, useState } from "react";
import axios from "axios";

type User = { _id?: string; name: string; age: number; email: string; password: string };

export default function Valores() {
  const [name, setName] = useState("");
  const [age, setAge] = useState<number>(0);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [list, setList] = useState<User[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await axios.get<User[]>("/api/usuarios/users");
      setList(res.data);
    } catch (err) {
      console.error("fetch error", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = { name, age, email, password };

    try {
      if (editingId) {
        // EDIT (PUT)
        const res = await axios.put<User>(`/api/usuarios/${editingId}`, payload);
        setList(prev => prev.map(u => (u._id === editingId ? res.data : u)));
        setEditingId(null);
      } else {
        // CREATE (POST)
        const res = await axios.post<User>("/api/usuarios/users", payload);
        console.log("usuario creado en frontend:", res.data);
        setList(prev => [...prev, res.data]);
      }

      setName("");
      setAge(0);
      setEmail("");
      setPassword("");
    } catch (err) {
      console.error("submit error", err);
    }
  };

  const startEdit = (u: User) => {
    if (!u._id) return;
    setEditingId(u._id);
    setName(u.name);
    setAge(u.age);
    setEmail(u.email);
    setPassword(u.password);
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    if (!confirm("¿Eliminar este usuario?")) return;
    try {
      await axios.delete(`/api/usuarios/${id}`);
      setList(prev => prev.filter(u => u._id !== id));
    } catch (err) {
      console.error("delete error", err);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <h2>{editingId ? "Editar usuario" : "Crear usuario"}</h2>

        <div>
          <label htmlFor="name">name</label>
          <input id="name" name="name" value={name} onChange={(e) => setName(e.target.value)} />
        </div>

        <div>
          <label htmlFor="age">age</label>
          <input id="age" name="age" type="number" value={age} onChange={(e) => setAge(Number(e.target.value))} />
        </div>

        <div>
          <label htmlFor="email">email</label>
          <input id="email" name="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>

        <div>
          <label htmlFor="password">password</label>
          <input id="password" name="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>

        <button type="submit">{editingId ? "Actualizar" : "Ingresar"}</button>
      </form>

      <hr />

      <h3>Usuarios (loading: {String(loading)})</h3>
      <ul>
        {list.map(u => (
          <li key={u._id}>
            {u.name} - {u.email} - {u.age}
            <button onClick={() => startEdit(u)}>Editar</button>
            <button onClick={() => handleDelete(u._id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

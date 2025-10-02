// app/components/CreateUserForm.tsx
"use client";

import { useState } from "react";
import axios from "axios";

type FormState = {
  name: string;
  email: string;
  age?: number | "";
};

export default function CreateUserForm({
  onCreated,
}: {
  onCreated?: (newUser: any) => void;
}) {
  const [form, setForm] = useState<FormState>({ name: "", email: "", age: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: name === "age" ? (value === "" ? "" : Number(value)) : value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    // validación simple cliente
    if (!form.name.trim() || !form.email.trim()) {
      setError("El nombre y el email son obligatorios.");
      return;
    }

    try {
      setLoading(true);
      const payload = {
        name: form.name,
        email: form.email,
        age: form.age === "" ? undefined : form.age,
      };

      // llamada POST con axios al endpoint que ya tienes
      const res = await axios.post("/api/users", payload, {
        headers: { "Content-Type": "application/json" },
        // timeout: 5000, // opcional
      });

      // res.data debería contener { success: true, data: newUser }
      if (res.data?.success) {
        setSuccess("Usuario creado correctamente.");
        setForm({ name: "", email: "", age: "" });
        if (onCreated) onCreated(res.data.data);
      } else {
        setError("No se pudo crear el usuario (respuesta inesperada).");
      }
    } catch (err: any) {
      console.error("POST /api/users error (cliente):", err);
      // manejar distintos tipos de error
      if (err.response) {
        // respuesta desde el servidor
        setError(`Error servidor: ${err.response.status} - ${err.response.data?.message || err.response.statusText}`);
      } else {
        setError("Error de red o del cliente al realizar la petición.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 420 }}>
      <h3>Crear usuario</h3>

      <div>
        <label>Nombre</label><br />
        <input name="name" value={form.name} onChange={handleChange} />
      </div>

      <div>
        <label>Email</label><br />
        <input name="email" value={form.email} onChange={handleChange} />
      </div>

      <div>
        <label>Edad</label><br />
        <input name="age" value={String(form.age)} onChange={handleChange} type="number" />
      </div>

      <div style={{ marginTop: 8 }}>
        <button type="submit" disabled={loading}>{loading ? "Guardando..." : "Crear"}</button>
      </div>

      {error && <p style={{ color: "crimson" }}>{error}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}
    </form>
  );
}

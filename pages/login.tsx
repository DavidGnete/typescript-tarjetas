import React, { useState } from "react";
import { useRouter } from "next/router";
import { authenticate } from "@/lib/auth";
import styles from "@/styles/Login.module.css";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    const user = authenticate(email.trim(), password);
    if (user) {
      sessionStorage.setItem(
        "loggedUser",
        JSON.stringify({ id: user.id, name: user.name, email: user.email })
      );
      router.push("/dashboard");
    } else {
      setError("Credenciales incorrectas");
    }
  }

  return (
    <div className={styles.container}>
      <form onSubmit={handleSubmit} className={styles.card}>
        <h1 className={styles.title}>Iniciar Sesión</h1>

        <label className={styles.label}>Email</label>
        <input
          className={styles.input}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label className={styles.label}>Contraseña</label>
        <input
          className={styles.input}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className={styles.button}>
          Entrar
        </button>

        {error && <p className={styles.error}>{error}</p>}
        <p className={styles.note}>
          Usa <b>sofia@example.com / 12345</b> para probar
        </p>
      </form>
    </div>
  );
}

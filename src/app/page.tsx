import Image from "next/image";
import styles from "./page.module.css";

// app/page.tsx (simple ejemplo)
import CreateUserForm from "../app/components/createforms";

export default function Page() {
  return (
    <main style={{ padding: 24 }}>
      <CreateUserForm />
      {/* Si tienes un listado de usuarios, colócalo aquí abajo */}
      {/* <UsersList /> */}
    </main>
  );
}

import { user } from "@/types/users";
import { usuarios } from "@/data/users";

export function authenticate(email: string, password:string): user | null {

    console.log(`intentando un login para ${email}`);
    const user = usuarios.find( u => u.email === email && u.password === password);
    if (user){
        console.log("autenticacion exitosa",user);
        return user;
    }

    console.log("fallo en autenticacion");
    return null;
}
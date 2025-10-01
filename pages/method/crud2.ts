// method/crud.ts
import { user, usuarios } from "@/data/users";
export class UserStore {
  private items: user[] = [...usuarios];

  list(): user[] {
    console.log("GET /agenda", this.items);
    return this.items;
  }

  findByName(name: string): user | undefined {
    console.log("GET /agenda?name=" + name);
    return this.items.find((i) => i.name === name);
  }

  create(newContact: user) {
    console.log("POST /agenda", newContact);
    this.items.push(newContact);
  }

  update(id: number, newname:string, newEmail: string) {
    const contact = this.items.find((i) => i.id === id);
    if (contact) {
      contact.name = newname;
      contact.email = newEmail;
    }
  }

  remove(id: number) {
    console.log("DELETE /agenda/" + id);
    this.items = this.items.filter((i) => i.id !== id);
  }
}

import { conectDB } from "@/app/lib/db";
import Property from "@/app/database/models/property";
import type { NextApiRequest, NextApiResponse } from "next";


export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    await conectDB();
    const {id} = req.query;

    if (req.method === "GET") {
        const user = await Property.findById(id);
        if (!user) return res.status(404).json({message: "no encontrado"});
        return res.status(200).json(user);
    }

    if (req.method === "PUT") {
        const update = await Property.findByIdAndUpdate(id,req.body, {new:true});
        if (!update) return res.status(404).json({ message: "no encontrado"});
        return res.status(200).json(update);
    }

    if (req.method === "DELETE"){
        const deleted = await Property.findByIdAndDelete(id);
        if (!deleted) return res.status(404).json({message: "no encontrado"});
    }

    res.setHeader("ALLOW", ["GET","PUT","DELETE"]);
    res.status(405).end(`Metodo ${req.method} no permitido`);
}
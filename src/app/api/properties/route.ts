import { conectDB } from "@/app/lib/db";
import Property from "@/app/database/models/property"; 
import type { NextApiRequest, NextApiResponse } from "next";


export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    try {
        await conectDB();

        if( req.method === "GET") {
            const users = await Property.find();
            return res.status(200).json(users);
        }
        if (req.method === "POST") {
            const user = await Property.create(req.body);
            console.log("Uusario creado", user);
            return res.status(201).json(user);
        }

        res.setHeader("Allow",["GET", "POST"]);
        res.status(405).end(`Metodo ${req.method} no permitido`);
    }catch (error: any) {
        console.log("error en las rutas", error.message);
        return res.status(500).json({message: "error en el servidor", error: error.message});
    }
    
}
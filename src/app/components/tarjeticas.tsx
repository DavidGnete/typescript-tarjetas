import React from "react";
import { Cards } from './cards';
import { Images } from "../assents/images";


const variantes =[
    {
        title:"Santander",
        description:"Tierra del salvador",
        image:Images.image1,
        clasname:"tarjeta1"
    },
    {
        title:"caldas",
        description:"Muy caliente ",
        image:Images.image2,
        clasname:"tarjeta2"
    },
        {
        title:"jerico",
        description:"Iglesia muy turistica",
        image:Images.image3,
        clasname:"tarjeta"
    },
    {
        title:"bolivar",
        description:"Tierra de valientes",
        image:Images.image2,
        clasname:"tarjeta2"
    }
]
export const Muchas:React.FC =() => {
    return (
        <div className="lista-task">
            {variantes.map((item,index)=>(
            <Cards
            key={index}
            clasname={item.clasname}
            title={item.title}
            description={item.description}
            image={item.image}
            />
            ))}
        </div>
    );
}

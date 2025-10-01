import React from "react";
import { Cards } from './cards';
import { Images } from "../assents/images";


const variantes =[
    {
        title:"Search engine optimization",
        description:"Learn More",
        image:Images.image3,
        clasname:"tarjeta1"
    },
    {
        title:"Pay-per-click advertising",
        description:"Learn More",
        image:Images.image2,
        clasname:"tarjeta2"
    },
    {
        title:"Social Media Marketing",
        description:"Learn More",
        image:Images.image3,
        clasname:"tarjeta3"
    },
    {
        title:"Email Marketing",
        description:"Learn More",
        image:Images.imagen4,
        clasname:"tarjeta4"
    },
    {
        title:"Content Creation",
        description:"Learn More",
        image:Images.imagen5,
        clasname:"tarjeta5"
    },
    {
        title:"Analytic and Tracking",
        description:"Learn More",
        image:Images.imagen6,
        clasname:"tarjeta6"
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

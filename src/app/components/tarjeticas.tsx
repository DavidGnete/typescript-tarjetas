import React from "react";
import { Cards } from './cards';
import Image from 'next/image';

const variantes =[
    {
        title:"los nueve caminos",
        description:"aleluya",
        image:"/icono.png",
        clasname:"tarjeta1"
    },
    {
        title:"SocMarketinial Media g",
        description:"Social Media",
        image:"/icono.png",
        clasname:"tarjeta2"
    },
    {
        title:"holaa",
        description:"aleluya",
        image:"/icono.png",
        clasname:"tarjeta3"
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
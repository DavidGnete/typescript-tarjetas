import React from "react";
import "../styles/Card.css";
import { Images } from "../assents/images";


interface prueba {
  title:string
  description:string
  image:string
  clasname:string
}


export const Cards: React.FC<prueba>= ({title, description,clasname,image}) => {
  return(
    <div className={`card ${clasname}`}>
            <div className="icono">
            <h1 >{title}</h1>
            <img src={Images.image1} alt={`${title} icon`} />
            <p className="description-position description">{description}</p>
            </div>
            <div className="imagen">
            <img className="icono2" src={image} alt={`${title} icon`} />
        </div>
    </div>
  )
}
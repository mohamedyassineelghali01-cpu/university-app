import { useState } from 'react';
import { Link } from 'react-router-dom';


import './StudentCard.css'

function StudentCard(props) {
  
  const [coordonneesvisibles, setCoordonneesvisibles] = useState(false);
  function basculerinformation() {
    setCoordonneesvisibles(!coordonneesvisibles);
  }
  <button onClick={basculerinformation}>
    {coordonneesvisibles 
    ? "masquer les coordonnées"
    : "Afficher les coordonnées"}
  </button>


  return (
   
      <div className="card">
        <h1 id="F">Fiche Etudiant</h1>
        <img src={props.image} alt="" id="img"/>

        <h3><span id='np'>Nom & prénom :</span> {props.nom} {props.prenom} </h3> 
        {coordonneesvisibles && (
          <>
         <h3><span id='email'>Email :</span>  {props.Email} </h3>
      
         <h3><span id='tel'>Teléphone :</span>  {props.Teléphone}</h3>     
         </>
        )}
        <h3><span id='fi'>Filére :</span> {props.Filére} </h3>

        <h3><span id='ae'>Année d'etude :</span> {props.Annéedetude}</h3>

        <h3><span id='g'>Groupe :</span>  {props.Groupe}</h3>

        <h3><span id='v'>Ville :</span> {props.Ville} </h3>

        <Link to={`/etudiants/${props.id}`}>
          <button id='bt'>Détails</button>
        </Link>

        <a href={`mailto:${props.Email}`}>
          <button id='bt'>contacter</button>
        </a>
        <button onClick={() => props.onModifier(props.id)} id='bt'>modifier</button>
        <button onClick={() => props.onSupprimer(props.id)} id='bt'>supprimer</button>
        

      </div>

  )
}


export default StudentCard;
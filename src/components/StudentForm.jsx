import { useState } from "react";
import "./StudentForm.css";

function StudentForm() {
return (

<form className="sform">
    <h2>Ajouter un étudiant</h2>

    <div className="fgroup">
    <label For="nom">Nom:</label>
    <input type="text" id="nom" name="nom" placeholder="Entrez votre nom" required /> 
    </div>
             
    <div className="fgroup">
      <label For="prenom">Prénom:</label>
       <input type="text" id="prenom" name="prenom" placeholder="Entrez votre prénom" required />
    </div>
    

    <div className="fgroup">
        
       <label For="email">Email:</label>
       <input type="email" id="email" name="email" placeholder="Entrez votre email" required />    
    </div>
    

    <div className="fgroup">
      <label For="telephone">Téléphone:</label>
      <input type="tel" id="telephone" name="telephone" placeholder="Entrez votre numéro de téléphone" required />
    </div>

    <div className="fgroup">
        <label For="filiere">Filière:</label>
        <select id="filiere" name="filiere" required>
            <option value="">Sélectionnez votre filière</option>
            <option value="GLSI">Genie Logiciel et Systèmes d'Information</option>
            <option value="GTR">Génie des Télécommunications et Réseaux</option>
            <option value="GIT">Génie Informatique et Télécommunications</option>
        </select>   
    </div>

    <div className="fgroup">
        <label For="annee">Année d'étude:</label>
        <input type="text" id="annee" name="annee" placeholder="Entrez votre année d'étude" required />
    </div>  

    <div className="fgroup">
        <label For="groupe">Groupe:</label>
        <input type="text" id="groupe" name="groupe" placeholder="Entrez votre groupe" required />
    </div>

    <div className="fgroup">
        <label For="ville">Ville:</label>
        <input type="text" id="ville" name="ville" placeholder="Entrez votre ville" required />
    </div>

    <div className="fgroup">        
    <label For="image">Image:</label>
    <input type="file" id="image" name="image" accept="image/*"  /> 
    </div>


    <div className="faction"> 
    <button type="submit" className="btnsubmit">Ajouter</button>    
    </div>
</form>
)
}
export default StudentForm;
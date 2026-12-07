import { useState } from "react";
import "./StudentForm.css";

function StudentForm({ onAjouterEtudiant, etudiantAModifier, onModifierEtudiant }) {
  const [nom, setNom] = useState(etudiantAModifier?.nom || "");
  const [prenom, setPrenom] = useState(etudiantAModifier?.prenom || "");
  const [email, setEmail] = useState(etudiantAModifier?.Email || "");
  const [telephone, setTelephone] = useState(etudiantAModifier?.Teléphone || "");
  const [filiere, setFiliere] = useState(etudiantAModifier?.Filére || "");
  const [anneeEtude, setAnneeEtude] = useState(etudiantAModifier?.Annéedetude || "");
  const [groupe, setGroupe] = useState(etudiantAModifier?.Groupe || "");
  const [ville, setVille] = useState(etudiantAModifier?.Ville || "");
  const [image, setImage] = useState(etudiantAModifier?.image || "");
  const [erreurs, setErreurs] = useState({});

  function validerFormulaire() {
    const nouvellesErreurs = {};

    if (!nom.trim()) {
      nouvellesErreurs.nom = "Nom est obligatoire";
    }
    if (!prenom.trim()) {
      nouvellesErreurs.prenom = "Prénom est obligatoire";
    }
    if (!email.trim()) {
      nouvellesErreurs.email = "Email est obligatoire";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nouvellesErreurs.email = "Email invalide";
    }
    if (!telephone.trim()) {
      nouvellesErreurs.telephone = "Téléphone est obligatoire";
    }
    if (!filiere) {
      nouvellesErreurs.filiere = "Filière est obligatoire";
    }

    setErreurs(nouvellesErreurs);
    return Object.keys(nouvellesErreurs).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();

    const nouvelEtudiant = {
      nom: nom,
      prenom: prenom,
      Email: email,
      Teléphone: telephone,
      Filére: filiere,
      Annéedetude: anneeEtude,
      Groupe: groupe,
      Ville: ville,
      image: image,
    };

    if (!validerFormulaire()) {
      return;
    }

    if (etudiantAModifier) {
      onModifierEtudiant({
        ...etudiantAModifier,
        ...nouvelEtudiant,
      });
    } else {
      onAjouterEtudiant(nouvelEtudiant);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="sform" noValidate>
      <h2>{etudiantAModifier ? "Modifier l'étudiant" : "Ajouter un étudiant"}</h2>

      <div className="fgroup">
        <label htmlFor="nom">Nom:</label>
        <input
          type="text"
          id="nom"
          name="nom"
          placeholder="Entrez votre nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />
        {erreurs.nom && <p className="error-msg">{erreurs.nom}</p>}
      </div>

      <div className="fgroup">
        <label htmlFor="prenom">Prénom:</label>
        <input
          type="text"
          id="prenom"
          name="prenom"
          placeholder="Entrez votre prénom"
          value={prenom}
          onChange={(e) => setPrenom(e.target.value)}
          required
        />
        {erreurs.prenom && <p className="error-msg">{erreurs.prenom}</p>}
      </div>

      <div className="fgroup">
        <label htmlFor="email">Email:</label>
        <input
          type="email"
          id="email"
          name="email"
          placeholder="Entrez votre email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        {erreurs.email && <p className="error-msg">{erreurs.email}</p>}
      </div>

      <div className="fgroup">
        <label htmlFor="telephone">Téléphone:</label>
        <input
          type="tel"
          id="telephone"
          name="telephone"
          placeholder="Entrez votre numéro de téléphone"
          value={telephone}
          onChange={(e) => setTelephone(e.target.value)}
          required
        />
        {erreurs.telephone && <p className="error-msg">{erreurs.telephone}</p>}
      </div>

      <div className="fgroup">
        <label htmlFor="filiere">Filière:</label>
        <select
          id="filiere"
          name="filiere"
          value={filiere}
          onChange={(e) => setFiliere(e.target.value)}
          required
        >
          <option value="">Sélectionnez votre filière</option>
          <option value="Génie Logiciel et Systèmes d'Information">Génie Logiciel et Systèmes d'Information</option>
          <option value="Génie des Télécommunications et Réseaux">Génie des Télécommunications et Réseaux</option>
          <option value="Génie Informatique et Télécommunications">Génie Informatique et Télécommunications</option>
        </select>
        {erreurs.filiere && <p className="error-msg">{erreurs.filiere}</p>}
      </div>

      <div className="fgroup">
        <label htmlFor="annee">Année d'étude:</label>
        <input
          type="text"
          id="annee"
          name="annee"
          placeholder="Entrez votre année d'étude"
          value={anneeEtude}
          onChange={(e) => setAnneeEtude(e.target.value)}
          required
        />
      </div>

      <div className="fgroup">
        <label htmlFor="groupe">Groupe:</label>
        <input
          type="text"
          id="groupe"
          name="groupe"
          placeholder="Entrez votre groupe"
          value={groupe}
          onChange={(e) => setGroupe(e.target.value)}
          required
        />
      </div>

      <div className="fgroup">
        <label htmlFor="ville">Ville:</label>
        <input
          type="text"
          id="ville"
          name="ville"
          placeholder="Entrez votre ville"
          value={ville}
          onChange={(e) => setVille(e.target.value)}
          required
        />
      </div>

      <div className="fgroup">
        <label htmlFor="image">Image:</label>
        <input
          type="file"
          id="image"
          name="image"
          accept="image/*"
          onChange={(e) => {
            const fichier = e.target.files[0];
            if (fichier) {
              setImage(URL.createObjectURL(fichier));
            }
          }}
        />
      </div>

      <div className="faction">
        <button type="submit" className="btnsubmit">
          {etudiantAModifier ? "Modifier" : "Ajouter"}
        </button>
      </div>
    </form>
  );
}

export default StudentForm;
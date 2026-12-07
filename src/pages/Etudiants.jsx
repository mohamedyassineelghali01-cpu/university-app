import { useState, useContext } from "react";
import "./Etudiants.css";
import StudentCard from "../components/StudentCard";
import StudentForm from "../components/StudentForm";
import { StudentContext } from "../context/StudentContext";

function Etudiants() {

  const { etudiants, setEtudiants } = useContext(StudentContext);

  const [recherche, setRecherche] = useState("");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);


  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = { ...nouvelEtudiant, id: Date.now() };
    setEtudiants((anciens) => [...anciens, etudiantAvecId]);
    setAfficherFormulaire(false);
  }


  function supprimerEtudiant(id) {
    setEtudiants((anciens) => anciens.filter((e) => e.id !== id));
  }


  function modifierEtudiant(id) {
    const etudiant = etudiants.find((e) => e.id === id);
    setEtudiantAModifier(etudiant || null);
    setAfficherFormulaire(true);
  }

 
  function enregistrerModification(etudiantModifie) {
    setEtudiants((anciens) =>
      anciens.map((e) =>
        e.id === etudiantAModifier.id ? { ...etudiantModifie, id: e.id } : e
      )
    );
    setEtudiantAModifier(null);
    setAfficherFormulaire(false);
  }

  function basculerFormulaire() {
    if (afficherFormulaire) setEtudiantAModifier(null);
    setAfficherFormulaire(!afficherFormulaire);
  }

  const etudiantsFiltres = etudiants.filter((e) =>
    e.Filére.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <section className="etudiants">
      <h1>Gestion des étudiants</h1>

      <div className="actions">
        <button className="btn-toggle" onClick={basculerFormulaire}>
          {afficherFormulaire ? "×  Fermer" : "Ajouter un étudiant"}
        </button>
      </div>

      {afficherFormulaire && (
        <StudentForm
          key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
          onAjouterEtudiant={ajouterEtudiant}
          etudiantAModifier={etudiantAModifier}
          onModifierEtudiant={enregistrerModification}
        />
      )}

      <input
        type="text"
        className="recherche"
        placeholder="Rechercher par filière..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      <main className="container">
        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            id={etudiant.id}
            prenom={etudiant.prenom}
            nom={etudiant.nom}
            Email={etudiant.Email}
            Teléphone={etudiant.Teléphone}
            Filére={etudiant.Filére}
            Annéedetude={etudiant.Annéedetude}
            Groupe={etudiant.Groupe}
            Ville={etudiant.Ville}
            image={etudiant.image}
            onSupprimer={supprimerEtudiant}
            onModifier={modifierEtudiant}
          />
        ))}
      </main>
    </section>
  );
}

export default Etudiants;
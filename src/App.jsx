import { useState } from 'react'
import "./App.css";
import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import StudentCard from "./components/StudentCard.jsx";
import StudentForm from "./components/StudentForm.jsx";
import Footer from "./components/Footer.jsx";
import heroImg from './assets/pr.png';
import mr from './assets/mr.jpg';
import ge from './assets/ge.jpg';

function App() {
  const [etudiants, setEtudiants] = useState([
    {
      id: 1,
      nom: "Mohamed Yassine",
      prenom: "El ghali",
      Email: "mohamedyassineelghali01@gmail.com",
      Teléphone: "+216 25020408",
      Filére: "Génie Logiciel et Systèmes d'Information",
      Annéedetude: "2éme",
      Groupe: "GLSI2",
      Ville: "Mahdia",
      image: heroImg
    },
    {
      id: 2,
      prenom: "Slim",
      nom: "Boubaker",
      Email: "slimboubaker@gmail.com",
      Teléphone: "+216 99 999 999",
      Filére: "Génie des Télécommunications et Réseaux",
      Annéedetude: "2éme",
      Groupe: "GLSI2",
      Ville: "Mahdia",
      image: mr
    },
    {
      id: 3,
      prenom: "Sarra",
      nom: "Trabelsi",
      Email: "sarra.trabelsi@gmail.com",
      Teléphone: "+216 22 345 678",
      Filére: "Génie Logiciel et Systèmes d'Information",
      Annéedetude: "2éme",
      Groupe: "GLSI2",
      Ville: "Mahdia",
      image: ge
    },
    {
      id: 4,
      prenom: "Mariem",
      nom: "Khalfallah",
      Email: "mariem.khalfallah@gmail.com",
      Teléphone: "+216 27 567 890",
      Filére: "Génie Informatique et Télécommunications",
      Annéedetude: "2éme",
      Groupe: "GLSI2",
      Ville: "Mahdia",
      image: ge
    },
  ])
  const [recherche, setRecherche] = useState("");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);

  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = {
      ...nouvelEtudiant,
      id: Date.now(),
    };
    setEtudiants((anciensEtudiants) => [...anciensEtudiants, etudiantAvecId]);
  }

  function supprimerEtudiant(id) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.filter((etudiant) => etudiant.id !== id)
    );
  }

  function modifierEtudiant(id) {
    const etudiant = etudiants.find((e) => e.id === id);
    setEtudiantAModifier(etudiant || null);
  }

  function enregistrerModification(etudiantModifie) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.map((etudiant) =>
        etudiant.id === etudiantAModifier.id
          ? { ...etudiantModifie, id: etudiant.id } // on conserve l'id
          : etudiant
      )
    );
    setEtudiantAModifier(null);
  }

  const etudiantsFiltres = etudiants.filter((etudiant) =>
    etudiant.Filére.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <div className="app">
      <Header />
      <Navbar />

      <StudentForm
        key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
        onAjouterEtudiant={ajouterEtudiant}
        etudiantAModifier={etudiantAModifier}
        onModifierEtudiant={enregistrerModification}
      />

      <input
        type="text"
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
      <Footer />
    </div>
  )
}

export default App;
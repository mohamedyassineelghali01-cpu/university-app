import { useState } from 'react'
import "./App.css";
import Header from "./components/Header.jsx";
import Navbar from "./components/Navbar.jsx";
import StudentCard from "./components/StudentCard.jsx";
import Footer from "./components/Footer.jsx";
import heroImg from './assets/pr.png';
import mr from './assets/mr.jpg';
import ge from './assets/ge.jpg';



function App() {
const [etudiant, setEtudiant] = useState([
{
  id: 1,
  nom : "Mohamed Yassine",
  prenom : "El ghali",
  Email : "mohamedyassineelghali01@gmail.com" ,
  Teléphone : "+216 25020408",
  Filére : "Genie logiciel et systemes d'information",
  Annéedetude : "2éme",
  Groupe : "GLSI2",
  Ville : "Mahdia",
  image: heroImg
},
{
  id: 2,
    prenom: "Slim",
    nom: "Boubaker",
    Email: "slimboubaker@gmail.com",
    Teléphone: "+216 99 999 999",
    Filére: "Genie matimatique et informatique",
    Annéedetude : "2éme",
    Groupe : "GLSI2",
    Ville : "Mahdia",
    image: mr
  },
  {
    id: 3,
    prenom: "Sarra",
    nom: "Trabelsi",
    Email: "sarra.trabelsi@gmail.com",
    Teléphone: "+216 22 345 678",
    Filére: "Genie Logiciel et Systèmes d'Information",
    Annéedetude : "2éme",
    Groupe : "GLSI2",
    Ville : "mahdia",
    image: ge
  },
  {
    id: 4,
    prenom: "Mariem",
    nom: "Khalfallah",
    Email: "mariem.khalfallah@gmail.com",
    Teléphone: "+216 27 567 890",
    Filére: "Genie signal et télécommunication",
    Annéedetude : "2éme",
    Groupe : "GLSI2",
    Ville : "mahdia",
    image: ge
  },
])
const [recherche, setRecherche] = useState("");

  function ajouterEtudiant() {
    const nouveauEtudiant = {
      nom: "Nom de l'étudiant",
      prenom: "Prénom de l'étudiant",
      Email: "nouveau.etudiant@gmail.com",
      Teléphone: "+216 00 000 000",
      Filére: "Genie Logiciel et Systèmes d'Information",
      Annéedetude: "2éme",
      Groupe: "GLSI2",
      Ville: "Mahdia",
      image: heroImg
    };
    setEtudiant([...etudiant, nouveauEtudiant]);
  }
  function supprimerEtudiant(id) {
        setEtudiant(
        (
          anciensEtudiants,
        ) => anciensEtudiants.filter((etudiant) => etudiant.id !== id ),
      );
  }
  function modifierEtudiant(id) {
    const nouveauPrenom = prompt("Entrez le nouveau prénom de l'étudiant :");
    if (nouveauPrenom != null && nouveauPrenom.trim() !== "") 
    {
    setEtudiant(
      (anciensEtudiants) =>
        anciensEtudiants.map((etudiant) =>
          etudiant.id === id 
               ? {
                      ...etudiant,
                      prenom: nouveauPrenom.trim(),
                 }
               : etudiant,
        )
    );
  } 


} 
  const etudiantFiltre = etudiant.filter((etudiant) =>
    etudiant.Filére.toLowerCase().includes(recherche.toLowerCase())
  );
  return (
    <div className="app">
      <Header />
      <Navbar />
      <div className="actions">
        <button onClick={ajouterEtudiant}>+ Ajouter un étudiant</button>
      </div>
      <input type="text" 
         placeholder="Rechercher par filtere..." 
         value={recherche} 
         onChange={(e) => setRecherche(e.target.value)}
       />
      <main className="container">
        {etudiantFiltre.map((etudiant) => (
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



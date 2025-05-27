import "./index.css";
import "./App.css";
import Box from "./components/box";

function App() {
  return (
    <main>
      <header>
        <h1>The Job Board</h1>
      </header>
      <div className="container wrapper">
        <Box
          title="Full Time Sales Associate - Sydney Boutique"
          contractType="CDI"
          country="Australie"
          city="Sydney"
          className="red"
        />
        <Box
          title="Agent de Sécurité - Pantin"
          contractType="CDD"
          country="France"
          city="Pantin"
          className="green"
        />
        <Box
          title="Responsable d'Atelier (H/F)"
          contractType="CDD"
          country="France"
          city="Paris"
          className="yellow"
        />
        <Box
          title="Chef de Projets"
          contractType="CDD"
          country="France"
          city="Paris"
          className="blue"
        />
        <Box
          title="Développeur React.js"
          contractType="CDI"
          country="France"
          city="Paris"
          className="pink"
        />
        <Box
          title="Sales Associate Stockholm"
          contractType="CDI"
          country="Suède"
          city="Stockholm"
          className="red"
        />
        <Box
          title="Vendeur/se - Crans Montana"
          contractType="CDD"
          country="Suisse"
          city="Crans-Montana"
          className="green"
        />
        <Box
          title="CRM & Data Quality Analyst"
          contractType="CDI"
          country="USA"
          city="New York"
          className="yellow"
        />
        <Box
          title="Infirmier (H/F)"
          contractType="CDD"
          country="France"
          city="Pantin"
          className="blue"
        />
      </div>
    </main>
  );
}

export default App;

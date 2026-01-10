import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Musique from './functions/Musique/Musique';
import Calculatrice from './functions/Calculatrice/Calculatrice';
import Dessin from './functions/Dessin/Dessin';
import PlaceholderPage from './components/PlaceholderPage';

// Import de tous les styles
import './styles/App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/musique" element={<Musique />} />
        <Route path="/calculatrice" element={<Calculatrice />} />
        <Route path="/dessin" element={<Dessin />} />

        {/* Routes pour les placeholders */}
        <Route path="/jeux" element={<PlaceholderPage title="Jeux" />} />
        <Route path="/appel" element={<PlaceholderPage title="Appel" />} />
        <Route path="/message" element={<PlaceholderPage title="Message" />} />
        <Route path="/photo" element={<PlaceholderPage title="Photo" />} />
        <Route path="/video" element={<PlaceholderPage title="Vidéo" />} />
        <Route path="/chrono" element={<PlaceholderPage title="Chrono" />} />
        <Route path="/intime" element={<PlaceholderPage title="Intime" />} />
        <Route path="/porte" element={<PlaceholderPage title="Porte" />} />
        <Route path="/portail" element={<PlaceholderPage title="Portail" />} />
        <Route path="/commande" element={<PlaceholderPage title="Commande" />} />
        <Route path="/devinette" element={<PlaceholderPage title="Devinette" />} />
        <Route path="/tele" element={<PlaceholderPage title="Télé" />} />
        <Route path="/lumiere" element={<PlaceholderPage title="Lumière" />} />

        {/* Redirection vers l'accueil pour les routes inconnues */}
        <Route path="*" element={<Home />} />
      </Routes>
    </Router>
  );
}

export default App;

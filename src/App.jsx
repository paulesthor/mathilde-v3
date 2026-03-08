import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import SplitLayout from './components/Layout/SplitLayout';
import Home from './pages/Home';

import Realisations from './pages/Realisations';
import Prestations from './pages/Prestations';
import Creations from './pages/Creations';
import Dispo from './pages/Dispo';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
    <Router>
      <SplitLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/realisations" element={<Realisations />} />
          <Route path="/prestations" element={<Prestations />} />
          <Route path="/creations" element={<Creations />} />
          <Route path="/dispo" element={<Dispo />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </SplitLayout>
    </Router>
  );
}

export default App;

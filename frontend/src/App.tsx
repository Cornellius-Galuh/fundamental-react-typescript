import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import { NewsCard } from './components/NewsCard';
import './index.css';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { CreateNews } from './pages/CreateNews';
import { Navbar } from './components/Navbar';
import { NewsDetail } from './pages/NewsDetail';

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/create" element={<CreateNews />} />
        <Route path="/news/:id" element={<NewsDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

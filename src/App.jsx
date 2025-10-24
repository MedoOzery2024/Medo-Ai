import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import ImageToPDF from './pages/ImageToPDF';
import QuestionGenerator from './pages/QuestionGenerator';
import PDFReader from './pages/PDFReader';
import VoiceToText from './pages/VoiceToText';
import AIAssistant from './pages/AIAssistant';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app-container">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/image-to-pdf" element={<ImageToPDF />} />
            <Route path="/question-generator" element={<QuestionGenerator />} />
            <Route path="/pdf-reader" element={<PDFReader />} />
            <Route path="/voice-to-text" element={<VoiceToText />} />
            <Route path="/ai-assistant" element={<AIAssistant />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

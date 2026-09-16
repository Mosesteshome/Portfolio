import PortfolioDetails from './components/PortfolioDetails';
import IndexPage from './components/IndexPage';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { useEffect } from 'react';

function App() {
  useEffect(() => {
    document.title = "Muse Teshome Dejene — Product Manager, Software Engineer & Data Analyst";
  }, []);

  return (
    <Router basename="/Portfolio">
      <div className="App">
        <Routes>
          <Route path="/portfolio-details/:id" element={<PortfolioDetails />} />
          <Route path="/" element={<IndexPage />} />
          <Route path="*" element={<div style={{ textAlign: 'center', marginTop: '50px' }}>Page Not Found</div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

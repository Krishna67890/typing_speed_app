import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import TakeTest from './Pages/TakeTest/TakeTest';
import Practice from './Pages/Practice/Practice';
import Results from './Pages/Results/Results';
import Tips from './Pages/Tips/Tips';
import About from './Pages/About/About';
import './App.css';

function App() {
  const [testHistory, setTestHistory] = useState([]);

  const addTestResult = (result) => {
    setTestHistory(prev => [...prev, { ...result, id: Date.now(), date: new Date().toISOString() }]);
  };

  return (
    <Router>
      <div className="App">
        <Header />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<TakeTest onTestComplete={addTestResult} />} />
            <Route path="/practice" element={<Practice />} />
            <Route path="/results" element={<Results testHistory={testHistory} />} />
            <Route path="/tips" element={<Tips />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
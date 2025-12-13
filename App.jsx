import { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import OwnerInfoForm from './components/OwnerInfoForm';
import HouseInfoForm from './components/HouseInfoForm';
import ResultPage from './components/ResultPage';
import { generateReport } from './utils/FengShuiEngine';

function App() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ owner: null, house: null });
  const [report, setReport] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const dataStr = params.get('d');
    if (dataStr) {
      try {
        const parsed = JSON.parse(atob(dataStr));
        if (parsed.owner && parsed.house) {
          setData(parsed);
          const result = generateReport(parsed.owner, parsed.house);
          setReport(result);
          setStep(3);
        }
      } catch (e) {
        console.error("Invalid share link", e);
      }
    }
  }, []);

  const handleStart = () => setStep(1);

  const handleOwnerSubmit = (ownerData) => {
    setData(prev => ({ ...prev, owner: ownerData }));
    setStep(2);
  };

  const handleHouseSubmit = (houseData) => {
    const finalData = { ...data, house: houseData };
    setData(finalData);
    const result = generateReport(finalData.owner, houseData);
    setReport(result);
    setStep(3);
  };

  const handleRestart = () => {
    setStep(0);
    setData({ owner: null, house: null });
    setReport(null);
  };

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem', minHeight: '100vh' }}>
      <header style={{ marginBottom: '2rem', textAlign: 'center' }}>
        <h1 className="text-gradient" style={{ fontFamily: 'var(--font-serif)', fontSize: '1.5rem', margin: 0, cursor: 'pointer' }} onClick={() => setStep(0)}>
          中文房屋风水系统
        </h1>
      </header>

      <main>
        {step === 0 && <LandingPage onStart={handleStart} />}
        {step === 1 && <OwnerInfoForm onNext={handleOwnerSubmit} data={data.owner} />}
        {step === 2 && <HouseInfoForm onNext={handleHouseSubmit} onBack={() => setStep(1)} data={data.house} />}
        {step === 3 && report && <ResultPage report={report} onRestart={handleRestart} />}
      </main>

      <footer style={{ marginTop: '4rem', textAlign: 'center', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
        &copy; 2024 Feng Shui System. All rights reserved.
      </footer>
    </div>
  );
}

export default App;

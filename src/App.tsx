import { useState } from 'react';
import HomePage from './pages/HomePage';
import FarmHouseDetail from './pages/FarmHouseDetail';

function App() {
  const [currentPage, setCurrentPage] = useState<'home' | string>('home');
  const [selectedFarmHouse, setSelectedFarmHouse] = useState<string | null>(null);

  const handleFarmHouseClick = (farmHouseName: string) => {
    setSelectedFarmHouse(farmHouseName);
    setCurrentPage('detail');
    window.scrollTo(0, 0);
  };

  const handleBackToHome = () => {
    setCurrentPage('home');
    setSelectedFarmHouse(null);
    window.scrollTo(0, 0);
  };

  return (
    <>
      {currentPage === 'home' ? (
        <HomePage onFarmHouseClick={handleFarmHouseClick} />
      ) : (
        <FarmHouseDetail farmHouseName={selectedFarmHouse!} onBack={handleBackToHome} />
      )}
    </>
  );
}

export default App;

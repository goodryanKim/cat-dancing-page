import { useState, useEffect, useCallback } from 'react';
import Cat from './components/Cat';
import CatFact from './components/CatFact';
import ButtonGroup from './components/ButtonGroup';
import Stats from './components/Stats';
import { useLocalStorage } from './hooks/useLocalStorage';
import { cats, meows, facts, getRandomItem } from './data/catData';
import './App.css';

function App() {
  // 로컬 스토리지와 연동된 상태
  const [petCount, setPetCount] = useLocalStorage('petCount', 0);
  const [catChanges, setCatChanges] = useLocalStorage('catChanges', 0);
  const [factViews, setFactViews] = useLocalStorage('factViews', 0);

  // 로컬 상태
  const [currentCat, setCurrentCat] = useState(cats[0]);
  const [currentFact, setCurrentFact] = useState('');
  const [meowSound, setMeowSound] = useState('');

  // 초기 로드 시 랜덤 상식 표시
  useEffect(() => {
    setCurrentFact(getRandomItem(facts));
  }, []);

  // 고양이 쓰다듬기 핸들러
  const handlePetCat = useCallback(() => {
    setPetCount(prev => prev + 1);

    // 야옹 소리 표시
    const sound = getRandomItem(meows);
    setMeowSound(sound);

    // 2초 후 야옹 소리 제거
    setTimeout(() => {
      setMeowSound('');
    }, 2000);
  }, [setPetCount]);

  // 고양이 변경 핸들러
  const handleChangeCat = useCallback(() => {
    const newCat = getRandomItem(cats);
    setCurrentCat(newCat);
    setCatChanges(prev => prev + 1);
  }, [setCatChanges]);

  // 고양이 상식 표시 핸들러
  const handleShowFact = useCallback(() => {
    const newFact = getRandomItem(facts);
    setCurrentFact(newFact);
    setFactViews(prev => prev + 1);
  }, [setFactViews]);

  // 초기화 핸들러
  const handleReset = useCallback(() => {
    if (window.confirm('정말 모든 통계를 초기화하시겠습니까?')) {
      setPetCount(0);
      setCatChanges(0);
      setFactViews(0);
      setCurrentCat(cats[0]);
      setCurrentFact('고양이를 클릭해보세요! 😺');
      setMeowSound('');
      alert('통계가 초기화되었습니다!');
    }
  }, [setPetCount, setCatChanges, setFactViews]);

  return (
    <div className="app">
      <div className="container">
        <h1>🐱 고양이 놀이터 🐱</h1>

        <Cat
          cat={currentCat}
          onPet={handlePetCat}
          meowSound={meowSound}
        />

        <CatFact fact={currentFact} />

        <ButtonGroup
          onChangeCat={handleChangeCat}
          onShowFact={handleShowFact}
          onReset={handleReset}
        />

        <Stats
          petCount={petCount}
          catChanges={catChanges}
          factViews={factViews}
        />
      </div>
    </div>
  );
}

export default App;

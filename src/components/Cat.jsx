import { useState } from 'react';
import './Cat.css';

const Cat = ({ cat, onPet, meowSound }) => {
  const [pawPrints, setPawPrints] = useState([]);

  const handleClick = () => {
    onPet();
    createPawPrint();
  };

  const createPawPrint = () => {
    const id = Date.now();
    const newPaw = {
      id,
      x: Math.random() * 80 + 10,
      y: Math.random() * 80 + 10,
      offsetX: (Math.random() - 0.5) * 200,
      offsetY: (Math.random() - 0.5) * 200,
    };

    setPawPrints(prev => [...prev, newPaw]);

    // 2초 후 발자국 제거
    setTimeout(() => {
      setPawPrints(prev => prev.filter(paw => paw.id !== id));
    }, 2000);
  };

  return (
    <div className="cat-container">
      <div
        className="cat"
        onClick={handleClick}
        role="button"
        tabIndex={0}
        aria-label="고양이를 쓰다듬으세요"
      >
        {cat}
      </div>

      {meowSound && (
        <div className="meow-sound">{meowSound}</div>
      )}

      {pawPrints.map(paw => (
        <div
          key={paw.id}
          className="paw-print"
          style={{
            left: `${paw.x}%`,
            top: `${paw.y}%`,
            '--offset-x': `${paw.offsetX}px`,
            '--offset-y': `${paw.offsetY}px`,
          }}
        >
          🐾
        </div>
      ))}
    </div>
  );
};

export default Cat;

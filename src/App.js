import React, { useEffect, useState } from 'react';
import './App.css';
import Calculator from './Calculator';

function App() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    // Create floating particles
    const particleCount = 15;
    const newParticles = Array.from({ length: particleCount }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      animationDelay: Math.random() * 15,
      size: Math.random() * 3 + 2
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="App">
      {particles.map(particle => (
        <div
          key={particle.id}
          className="particle"
          style={{
            left: `${particle.left}%`,
            animationDelay: `${particle.animationDelay}s`,
            width: `${particle.size}px`,
            height: `${particle.size}px`
          }}
        />
      ))}
      <Calculator />
    </div>
  );
}

export default App;

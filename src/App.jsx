
import './App.css'


import React, { useState } from 'react';
import StudentCard from './components/StudentCard';

const App = () => {

  const [darkMode, setDarkMode] = useState(false);

  const students = [
    { id: 1, name: "Hashir", roll: "A101", batch: "2024", lang: "Java" },
    { id: 2, name: "Irshad", roll: "B205", batch: "2023", lang: "Python" },
    { id: 3, name: "Nawaz", roll: "C309", batch: "2024", lang: "TypeScript" },
  ];

  const appStyle = {
    backgroundColor: darkMode ? '#1a1a1a' : '#ffffff',
    minHeight: '100vh',
    padding: '20px',
    textAlign: 'center',
    fontFamily: 'Arial, sans-serif'
  };

  return (
    <div style={appStyle}>
      <h1 style={{ color: darkMode ? '#fff' : '#000' }}>Student Directory</h1>
      
      <button 
        onClick={() => setDarkMode(!darkMode)}
        style={{ padding: '10px 20px', cursor: 'pointer', marginBottom: '20px' }}
      >
        Switch to {darkMode ? 'Light' : 'Dark'} Mode
      </button>

      <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap' }}>
        {students.map((student) => (
          <StudentCard 
            key={student.id} 
            name={student.name}
            rollNumber={student.roll}
            batch={student.batch}
            favLanguage={student.lang}
            isDarkMode={darkMode}
          />
        ))}
      </div>
    </div>
  );
};

export default App;

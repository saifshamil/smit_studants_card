
const StudentCard = ({ name, rollNumber, batch, favLanguage, isDarkMode }) => {
  const cardStyle = {
    backgroundColor: isDarkMode ? '#2c3e50' : '#f9f9f9',
    color: isDarkMode ? '#ecf0f1' : '#333',
    border: '1px solid #ddd',
    borderRadius: '8px',
    padding: '16px',
    margin: '10px',
    width: '250px',
    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
  };

  return (
    <div style={cardStyle}>
      <h3>{name}</h3>
      <p><strong>Roll No:</strong> {rollNumber}</p>
      <p><strong>Batch:</strong> {batch}</p>
      <p><strong>Favorite Language:</strong> {favLanguage}</p>
    </div>
  );
};

export default StudentCard;
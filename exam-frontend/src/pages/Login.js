import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // This is the "GPS" for your app

const Login = () => {
  const [username, setUsername] = useState('');
  const navigate = useNavigate(); // This function lets us change pages

  const handleStart = () => {
    if (username.trim() === "") {
      alert("Please enter your name first!");
    } else {
      // This tells the browser to go to http://localhost:3000/exam
      navigate('/exam');
    }
  };

  return (
    <div style={{ padding: '100px', textAlign: 'center', fontFamily: 'Arial' }}>
      <h1>🎓 AI Secure Exam Portal</h1>
      <div style={{ marginTop: '30px' }}>
        <input 
          type="text" 
          placeholder="Enter Your Full Name" 
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ padding: '12px', width: '300px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
        <br/><br/>
        <button 
          onClick={handleStart} 
          style={{ 
            padding: '12px 30px', 
            backgroundColor: '#2c3e50', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px', 
            cursor: 'pointer',
            fontSize: '16px' 
          }}
        >
          Start Examination
        </button>
      </div>
    </div>
  );
};

export default Login;
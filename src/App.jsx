import React, { useState } from 'react';

function App() {
  // --- STATE (Memory for all features) ---
  const [password, setPassword] = useState('');
  const [strength, setStrength] = useState('none');
  const [color, setColor] = useState('#ccc');
  const [showPassword, setShowPassword] = useState(false); // New: Visibility toggle
  const [generatedPassword, setGeneratedPassword] = useState(''); // New: Suggested password

  // --- CORE LOGIC: Evaluate Strength ---
  const evaluatePassword = (pass) => {
    let score = 0;

    // Scoring Rules
    if (pass.length > 5) score += 1;
    if (pass.length > 10) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[a-z]/.test(pass) && /[A-Z]/.test(pass)) score += 1;
    if (/[!@#$%^&*()]/.test(pass)) score += 1;

    // Map Score to State and Color
    if (pass.length === 0) {
      setStrength('none');
      setColor('#ccc');
    } else if (score < 2) {
      setStrength('weak');
      setColor('#ff4d4f'); // Red
    } else if (score <= 3) {
      setStrength('medium');
      setColor('#faad14'); // Orange
    } else {
      setStrength('strong');
      setColor('#52c41a'); // Green
    }
  };

  // --- NEW LOGIC: Generate Strong Password ---
  const generateStrongPassword = () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()';
    let newGeneratedPassword = '';
    const length = 12;

    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * chars.length);
      newGeneratedPassword += chars[randomIndex];
    }
    setGeneratedPassword(newGeneratedPassword);
    setPassword(newGeneratedPassword);
    evaluatePassword(newGeneratedPassword);
  };

  // --- INPUT HANDLER ---
  const handleChange = (e) => {
    const newPassword = e.target.value;
    setPassword(newPassword);
    evaluatePassword(newPassword);
    setGeneratedPassword(''); // Clear suggestion if user starts typing
  };

  // --- NEW HANDLER: Visibility Toggle ---
  const togglePasswordVisibility = () => {
    setShowPassword(prevShowPassword => !prevShowPassword);
  };


  // --- UI and DYNAMIC STYLING ---
  return (
    <div
      style={{
        padding: '30px',
        maxWidth: '450px',
        minWidth: '350px',
        fontFamily: 'Arial, sans-serif',
        color: '#ffffff',
        backgroundColor: '#383c44',
        borderRadius: '10px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.4)',
        display: 'flex',
        flexDirection: 'column',
        gap: '15px'
      }}
    >
      <h1 style={{ textAlign: 'center', marginBottom: '10px' }}>Password Strength Checker</h1>

      {/* 1. Input Group with Visibility Toggle */}
      <div style={{ position: 'relative', display: 'flex' }}>
        <input
          // Dynamically change type between 'text' (Show) and 'password' (Hide)
          type={showPassword ? 'text' : 'password'}
          value={password}
          onChange={handleChange}
          placeholder="Enter your password"
          style={{
            flexGrow: 1,
            padding: '10px',
            fontSize: '16px',
            border: '1px solid #555',
            borderRadius: '5px',
            backgroundColor: '#282c34',
            color: '#ffffff'
          }}
        />
        {/* Visibility Toggle Button */}
        <button
          onClick={togglePasswordVisibility}
          style={{
            marginLeft: '10px',
            padding: '10px 15px',
            backgroundColor: '#555',
            color: '#fff',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          {showPassword ? 'Hide' : 'Show'}
        </button>
      </div>

      {/* 2. The Strength Bar Container */}
      <div
        style={{
          height: '10px',
          backgroundColor: '#eee',
          borderRadius: '5px',
          overflow: 'hidden'
        }}
      >
        {/* Dynamic Strength Bar */}
        <div
          style={{
            width: strength === 'none' ? '0%' : strength === 'weak' ? '33%' : strength === 'medium' ? '66%' : '100%',
            height: '100%',
            backgroundColor: color,
            transition: 'width 0.3s ease-in-out'
          }}
        />
      </div>

      {/* 3. Feedback Message */}
      <p style={{ color: color, fontWeight: 'bold' }}>
        Strength: {strength.toUpperCase()}
      </p>

      {/* 4. Suggest Strong Password Button */}
      <button
        onClick={generateStrongPassword}
        style={{
          marginTop: '10px',
          padding: '12px 20px',
          backgroundColor: '#007bff',
          color: '#fff',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
          fontSize: '16px',
          fontWeight: 'bold',
          transition: 'background-color 0.2s ease'
        }}
      >
        Suggest Strong Password
      </button>

      {/* 5. Optional: Display message about the suggested password */}
      {generatedPassword && (
        <p style={{ marginTop: '5px', fontSize: '14px', color: '#999', textAlign: 'center' }}>
          *A strong password has been generated and placed in the field.
        </p>
      )}
    </div>
  );
}

export default App;
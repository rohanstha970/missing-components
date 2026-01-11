import React, { useState } from 'react';

const MunavyaAuth = () => {
  // State to toggle between Login and Sign Up
  const [isLogin, setIsLogin] = useState(true);

  // Form handling logic (placeholder)
  const handleSubmit = (e) => {
    e.preventDefault();
    const type = isLogin ? "Login" : "Sign Up";
    console.log(`${type} form submitted`);
    // Add your backend API logic here
  };

  return (
    <div style={styles.pageContainer}>
      <div style={styles.card}>
        
        {/* Munavya Logo/Header */}
        <h1 style={styles.logo}>Munavya</h1>
        
        <h2 style={styles.subHeader}>
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          
          {/* Show Name field only if Signing Up */}
          {!isLogin && (
            <div style={styles.inputGroup}>
              <label style={styles.label}>Full Name</label>
              <input 
                type="text" 
                placeholder="John Doe" 
                style={styles.input} 
                required 
              />
            </div>
          )}

          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input 
              type="email" 
              placeholder="name@example.com" 
              style={styles.input} 
              required 
            />
          </div>

          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input 
              type="password" 
              placeholder="********" 
              style={styles.input} 
              required 
            />
          </div>

          <button type="submit" style={styles.button}>
            {isLogin ? 'Login' : 'Sign Up'}
          </button>
        </form>

        {/* Toggle between Login and Sign Up */}
        <p style={styles.toggleText}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span 
            onClick={() => setIsLogin(!isLogin)} 
            style={styles.link}
          >
            {isLogin ? 'Sign Up' : 'Login'}
          </span>
        </p>

      </div>
    </div>
  );
};

// Internal CSS Styles
const styles = {
  pageContainer: {
    minHeight: '100vh',
    width: '100%',
    backgroundColor: '#ffffff', // White page background
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  card: {
    width: '100%',
    maxWidth: '400px',
    padding: '40px',
    backgroundColor: '#ffffff',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)', // Subtle shadow for depth
    textAlign: 'center',
  },
  logo: {
    color: '#22c55e', // Green color for "Munavya"
    fontSize: '32px',
    fontWeight: 'bold',
    marginBottom: '10px',
    marginTop: '0',
  },
  subHeader: {
    color: '#333',
    fontSize: '20px',
    marginBottom: '30px',
    fontWeight: '500',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    textAlign: 'left',
  },
  inputGroup: {
    marginBottom: '15px',
  },
  label: {
    display: 'block',
    marginBottom: '5px',
    fontSize: '14px',
    color: '#666',
  },
  input: {
    width: '100%',
    padding: '12px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: '16px',
    boxSizing: 'border-box', // Ensures padding doesn't affect width
    outline: 'none',
    transition: 'border-color 0.3s',
  },
  button: {
    marginTop: '10px',
    width: '100%',
    padding: '12px',
    backgroundColor: '#22c55e', // Matching Green Button
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '16px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'background-color 0.3s',
  },
  toggleText: {
    marginTop: '20px',
    fontSize: '14px',
    color: '#666',
  },
  link: {
    color: '#22c55e', // Green link
    fontWeight: 'bold',
    cursor: 'pointer',
    textDecoration: 'underline',
  }
};

export default MunavyaAuth;
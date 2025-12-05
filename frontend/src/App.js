import React, { useState } from 'react';
import './App.css';
import URLForm from './components/URLForm';
import ResultCard from './components/ResultCard';

function App() {
  const [tinyUrl, setTinyUrl] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGenerateTinyUrl = async (targetUrl) => {
    setLoading(true);
    setError(null);
    setTinyUrl(null);

    try {
      const response = await fetch('http://localhost:8000/generate/tinyurl', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ target_url: targetUrl }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate tiny URL');
      }

      const data = await response.json();
      setTinyUrl(data);
    } catch (err) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div className="App">
      <div className="container">
        <h1>Tiny URL Generator</h1>
        <p className="subtitle">Create short, shareable URLs</p>
        
        <URLForm onSubmit={handleGenerateTinyUrl} loading={loading} />
        
        {error && <div className="error-message">{error}</div>}
        
        {tinyUrl && (
          <ResultCard
            tinyUrl={tinyUrl}
            onCopy={handleCopyToClipboard}
          />
        )}
      </div>
    </div>
  );
}

export default App;

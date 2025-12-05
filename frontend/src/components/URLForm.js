import React, { useState } from 'react';
import './URLForm.css';

const URLForm = ({ onSubmit, loading }) => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');

  const isValidUrl = (string) => {
    try {
      new URL(string);
      return true;
    } catch (_) {
      return false;
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (!url.trim()) {
      setError('Please enter a URL');
      return;
    }

    if (!isValidUrl(url)) {
      setError('Please enter a valid URL (e.g., https://example.com)');
      return;
    }

    onSubmit(url);
    setUrl('');
  };

  return (
    <form className="url-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor="url-input">Enter Long URL:</label>
        <input
          id="url-input"
          type="text"
          placeholder="https://example.com/very/long/url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          disabled={loading}
          className={error ? 'input-error' : ''}
        />
        {error && <span className="error-text">{error}</span>}
      </div>
      <button type="submit" disabled={loading} className="submit-btn">
        {loading ? 'Generating...' : 'Generate Tiny URL'}
      </button>
    </form>
  );
};

export default URLForm;

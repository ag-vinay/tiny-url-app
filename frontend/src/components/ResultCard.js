import React from 'react';
import './ResultCard.css';

const ResultCard = ({ tinyUrl, onCopy }) => {
  return (
    <div className="result-card">
      <h2>Your Tiny URL is Ready!</h2>
      
      <div className="result-item">
        <label>Key:</label>
        <div className="result-value">
          <span>{tinyUrl.key}</span>
          <button
            className="copy-btn"
            onClick={() => onCopy(tinyUrl.key)}
            title="Copy to clipboard"
          >
            📋
          </button>
        </div>
      </div>

      <div className="result-item">
        <label>Tiny URL:</label>
        <div className="result-value">
          <a href={tinyUrl.tiny_url} target="_blank" rel="noopener noreferrer">
            {tinyUrl.tiny_url}
          </a>
          <button
            className="copy-btn"
            onClick={() => onCopy(tinyUrl.tiny_url)}
            title="Copy to clipboard"
          >
            📋
          </button>
        </div>
      </div>

      <div className="info-box">
        <p>✓ You can now share this tiny URL!</p>
        <p>Click the copy button to quickly copy the URL to your clipboard.</p>
      </div>
    </div>
  );
};

export default ResultCard;

import React from 'react';
import './styles/App.css';

import { icons } from './functions/iconsConfig';

function App() {
  return (
    <div className="phone">
      <div className="phone-border-pattern"></div>

      {/* SVG Filter for hand-drawn effect */}
      <svg style={{ position: 'absolute', width: 0, height: 0 }}>
        <filter id="rough-paper">
          <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="5" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="2" />
        </filter>
        <filter id="sketchy-lines">
          <feTurbulence type="turbulence" baseFrequency="0.05" numOctaves="2" result="turbulence" />
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="3" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>

      <div className="screen">
        <div className="status-bar">
          <span className="time">17:27</span>
          <span className="time">17:27</span>
        </div>

        <div className="icon-grid">
          {icons.map((icon, index) => (
            <div key={index} className="icon-item">
              <div
                className="icon-wrapper sketchy"
                style={{
                  backgroundPosition: `${(icon.x / 3) * 100}% ${(icon.y / 3) * 100}%`
                }}
              >
              </div>
              <div className="icon-label">{icon.name}</div>
            </div>
          ))}
        </div>

        <div className="footer-decorations">
          <span className="decor-item smile1"></span>
          <span className="decor-item heart1"></span>
          <span className="decor-item lips1"></span>
          <span className="decor-item heart2"></span>
          <span className="decor-item smile2"></span>
        </div>
      </div>
    </div>
  );
}

export default App;

import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { icons } from "../functions/iconsConfig";
import "../styles/App.css";

export default function Home() {
    const [time, setTime] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, '0');
            const minutes = String(now.getMinutes()).padStart(2, '0');
            setTime(`${hours}:${minutes}`);
        };
        updateTime();
        const timer = setInterval(updateTime, 60000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="phone">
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
                    <span>{time}</span>
                    <div>
                        <span style={{ fontSize: '0.9rem', marginRight: '8px' }}>WiFi</span>
                        <div className="battery-icon">
                            <div className="battery-level"></div>
                        </div>
                    </div>
                </div>

                <div className="icon-grid">
                    {icons.map((icon, index) => (
                        <div
                            key={index}
                            className="icon-item"
                            onClick={() => navigate(`/${icon.folder.toLowerCase()}`)}
                            style={{ cursor: 'pointer' }}
                        >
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

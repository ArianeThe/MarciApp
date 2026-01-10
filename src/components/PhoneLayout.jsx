import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/App.css";

export default function PhoneLayout({ children, title }) {
    const [time, setTime] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const hours = String(now.getHours()).padStart(2, "0");
            const minutes = String(now.getMinutes()).padStart(2, "0");
            setTime(`${hours}:${minutes}`);
        };

        updateTime();
        const interval = setInterval(updateTime, 60000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="phone-layout-container">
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

            <div className="smartphone sketchy">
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

                    {title && (
                        <header>
                            <h1>{title}</h1>
                        </header>
                    )}

                    <div className="screen-content" style={{ flexGrow: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
                        {children}
                    </div>

                    <div className="nav-bar">
                        <div className="nav-home-btn" onClick={() => navigate("/")}></div>
                    </div>
                </div>
            </div>
        </div>
    );
}

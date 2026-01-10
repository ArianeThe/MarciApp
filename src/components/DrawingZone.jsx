import React, { useRef, useState, useEffect } from 'react';
import '../styles/dessin.css';

const DrawingZone = () => {
    const canvasRef = useRef(null);
    const [drawing, setDrawing] = useState(false);
    const [tool, setTool] = useState('free'); // 'free', 'rect', 'circle' 
    const [color, setColor] = useState('#000');
    const [brushSize, setBrushSize] = useState(3);
    const [start, setStart] = useState({ x: 0, y: 0 });

    // Initialisation du contexte
    const getContext = () => {
        const ctx = canvasRef.current.getContext('2d');
        ctx.strokeStyle = color;
        ctx.lineWidth = brushSize;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        return ctx;
    };

    const handleStart = (x, y) => {
        const rect = canvasRef.current.getBoundingClientRect();
        const mouseX = x - rect.left;
        const mouseY = y - rect.top;
        setStart({ x: mouseX, y: mouseY });
        setDrawing(true);

        if (tool === 'free') {
            const ctx = getContext();
            ctx.beginPath();
            ctx.moveTo(mouseX, mouseY);
        }
    };

    const handleMove = (x, y) => {
        if (!drawing) return;
        const rect = canvasRef.current.getBoundingClientRect();
        const currentX = x - rect.left;
        const currentY = y - rect.top;

        if (tool === 'free') {
            const ctx = getContext();
            ctx.lineTo(currentX, currentY);
            ctx.stroke();
        }
    };

    const handleEnd = (x, y) => {
        if (!drawing) return;

        if (tool !== 'free') {
            const rect = canvasRef.current.getBoundingClientRect();
            const endX = x - rect.left;
            const endY = y - rect.top;
            const ctx = getContext();

            if (tool === 'rect') {
                ctx.strokeRect(start.x, start.y, endX - start.x, endY - start.y);
            } else if (tool === 'circle') {
                const radius = Math.sqrt((endX - start.x) ** 2 + (endY - start.y) ** 2);
                ctx.beginPath();
                ctx.arc(start.x, start.y, radius, 0, 2 * Math.PI);
                ctx.stroke();
            }
        }
        setDrawing(false);
    };

    const clearCanvas = () => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    };

    // Mouse Events
    const onMouseDown = (e) => handleStart(e.clientX, e.clientY);
    const onMouseMove = (e) => handleMove(e.clientX, e.clientY);
    const onMouseUp = (e) => handleEnd(e.clientX, e.clientY);

    // Touch Events
    const onTouchStart = (e) => {
        const touch = e.touches[0];
        handleStart(touch.clientX, touch.clientY);
    };
    const onTouchMove = (e) => {
        const touch = e.touches[0];
        handleMove(touch.clientX, touch.clientY);
    };
    const onTouchEnd = (e) => {
        const touch = e.changedTouches[0];
        handleEnd(touch.clientX, touch.clientY);
    };

    return (
        <div className="drawing-container">
            <div className="drawing-toolbar">
                <select value={tool} onChange={(e) => setTool(e.target.value)}>
                    <option value="free">Libre</option>
                    <option value="rect">Rectangle</option>
                    <option value="circle">Cercle</option>
                </select>

                <input type="color" value={color} onChange={(e) => setColor(e.target.value)} title="Couleur" />

                <div className="brush-size-container">
                    <span>{brushSize}px</span>
                    <input
                        type="range"
                        min="1"
                        max="20"
                        value={brushSize}
                        onChange={(e) => setBrushSize(parseInt(e.target.value))}
                    />
                </div>

                <button className="btn-reset" onClick={clearCanvas}>Reset</button>
            </div>

            <canvas
                ref={canvasRef}
                width={280}
                height={420}
                className="drawing-canvas"
                onMouseDown={onMouseDown}
                onMouseMove={onMouseMove}
                onMouseUp={onMouseUp}
                onMouseLeave={() => setDrawing(false)}
                onTouchStart={onTouchStart}
                onTouchMove={onTouchMove}
                onTouchEnd={onTouchEnd}
            />
        </div>
    );
};

export default DrawingZone;


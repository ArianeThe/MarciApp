import React from "react";
import PhoneLayout from "./PhoneLayout";

export default function PlaceholderPage({ title }) {
    return (
        <PhoneLayout title={title}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', flexGrow: 1, padding: '20px', textAlign: 'center' }}>
                <div style={{ fontSize: '5rem', marginBottom: '20px' }}>🎨</div>
                <h2 style={{ fontSize: '2rem' }}>Bientôt disponible !</h2>
                <p style={{ fontSize: '1.2rem', color: '#555' }}>Nous dessinons encore l'écran pour cette application.</p>
            </div>
        </PhoneLayout>
    );
}

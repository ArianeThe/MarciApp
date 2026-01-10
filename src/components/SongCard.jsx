// src/components/SongCard.jsx
export default function SongCard({ title, artist, url }) {
    return (
        <div className="song-card">
            <div className="song-info">
                <div className="song-title">{title}</div>
                <div className="song-artist">{artist}</div>
            </div>

            <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="play-btn"
                title="Voir le clip"
            >
                ▶
            </a>
        </div>
    );
}

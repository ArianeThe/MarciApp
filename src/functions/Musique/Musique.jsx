import React from "react";
import { songs } from "../../data/songs";
import SongCard from "../../components/SongCard";
import PhoneLayout from "../../components/PhoneLayout";
import "../../styles/Musique.css";

export default function Musique() {
    return (
        <PhoneLayout title="Ma Playlist">
            <div className="playlist-container">
                {songs.map((song, index) => (
                    <SongCard
                        key={index}
                        title={song.title}
                        artist={song.artist}
                        url={song.url}
                    />
                ))}
            </div>
        </PhoneLayout>
    );
}


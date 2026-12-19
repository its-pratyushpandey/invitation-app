import { Music } from "lucide-react";

type AudioPlayerProps = {
  playing: boolean;
  onToggle: () => void;
};

export const AudioPlayer = ({ playing, onToggle }: AudioPlayerProps) => (
  <button
    type="button"
    className={`im-music-toggle ${playing ? "im-music-toggle--playing" : ""}`}
    onClick={onToggle}
    aria-label={playing ? "Pause background music" : "Play background music"}
    title={playing ? "Pause music" : "Play music"}
  >
    {playing ? (
      <span className="im-music-eq" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </span>
    ) : (
      <Music className="im-music-note-icon" size={20} strokeWidth={2} aria-hidden="true" />
    )}
  </button>
);

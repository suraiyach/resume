import React, { useState } from "react";
import { ExternalLink, Link2, RotateCcw } from "lucide-react";

const DEFAULT_SPOTIFY_URL = "https://open.spotify.com/track/2igwFfvr1OAGX9SKDCPBwO";
const STORAGE_KEY = "suraiya_spotify_url";

function toSpotifyEmbedUrl(rawUrl: string, isDark: boolean): string | null {
  try {
    const parsed = new URL(rawUrl.trim());
    if (!parsed.hostname.includes("spotify.com")) return null;
    // Match /track/ID, /playlist/ID, /album/ID, /artist/ID, /episode/ID, /show/ID
    const match = parsed.pathname.match(/^\/(intl-[a-z-]+\/)?(track|playlist|album|artist|episode|show)\/([a-zA-Z0-9]+)/);
    if (!match) return null;
    const kind = match[2];
    const id = match[3];
    return `https://open.spotify.com/embed/${kind}/${id}?utm_source=generator${isDark ? "&theme=0" : ""}`;
  } catch {
    return null;
  }
}

interface SpotifyWidgetProps {
  theme: "light" | "dark";
}

export const SpotifyWidget: React.FC<SpotifyWidgetProps> = ({ theme }) => {
  const [spotifyUrl, setSpotifyUrl] = useState<string>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved && toSpotifyEmbedUrl(saved, false) ? saved : DEFAULT_SPOTIFY_URL;
  });
  const [isEditing, setIsEditing] = useState(false);
  const [draftUrl, setDraftUrl] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const embedUrl =
    toSpotifyEmbedUrl(spotifyUrl, theme === "dark") ||
    toSpotifyEmbedUrl(DEFAULT_SPOTIFY_URL, theme === "dark")!;

  const isDefault = spotifyUrl === DEFAULT_SPOTIFY_URL;

  const handleConnectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const valid = toSpotifyEmbedUrl(draftUrl, theme === "dark");
    if (!valid) {
      setErrorMsg("Paste a valid open.spotify.com track, album, or playlist URL.");
      return;
    }
    setSpotifyUrl(draftUrl.trim());
    localStorage.setItem(STORAGE_KEY, draftUrl.trim());
    setDraftUrl("");
    setErrorMsg("");
    setIsEditing(false);
  };

  const handleReset = () => {
    setSpotifyUrl(DEFAULT_SPOTIFY_URL);
    localStorage.removeItem(STORAGE_KEY);
    setErrorMsg("");
    setIsEditing(false);
  };

  return (
    <div className="spotify-card" id="spotify">
      <div className="spotify-card-header">
        <div className="spotify-badge-group">
          <span className="spotify-logo-dot" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.72 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
            </svg>
          </span>
          <div className="spotify-eq" aria-hidden="true">
            <span />
            <span />
            <span />
            <span />
          </div>
          <span className="spotify-status-text">
            {isDefault ? "ON REPEAT · NEW YORK ANTHEM" : "SPOTIFY CONNECTED"}
          </span>
        </div>

        <div className="spotify-actions">
          <button
            type="button"
            className="spotify-mini-btn"
            onClick={() => {
              setIsEditing((prev) => !prev);
              setErrorMsg("");
            }}
            title="Connect another Spotify track or playlist"
          >
            <Link2 size={12} />
            <span>{isEditing ? "Close" : "Connect"}</span>
          </button>

          {!isDefault && (
            <button
              type="button"
              className="spotify-mini-btn"
              onClick={handleReset}
              title="Reset to Empire State Of Mind"
            >
              <RotateCcw size={12} />
            </button>
          )}

          <a
            href={spotifyUrl}
            target="_blank"
            rel="noreferrer"
            className="spotify-open-link"
            title="Open on Spotify"
          >
            <span>Open</span>
            <ExternalLink size={12} />
          </a>
        </div>
      </div>

      {isEditing && (
        <form className="spotify-connect-form" onSubmit={handleConnectSubmit}>
          <input
            type="url"
            value={draftUrl}
            onChange={(e) => setDraftUrl(e.target.value)}
            placeholder="https://open.spotify.com/track/... or /playlist/..."
            className="spotify-connect-input"
            aria-label="Spotify track or playlist URL"
          />
          <button type="submit" className="spotify-connect-submit">
            Save
          </button>
          {errorMsg && <p className="spotify-connect-error">{errorMsg}</p>}
        </form>
      )}

      <div className="spotify-embed-wrap">
        <iframe
          style={{ borderRadius: "12px" }}
          src={embedUrl}
          width="100%"
          height="152"
          frameBorder="0"
          allowFullScreen
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          loading="lazy"
          title="Spotify Player - Empire State Of Mind"
        />
      </div>
    </div>
  );
};

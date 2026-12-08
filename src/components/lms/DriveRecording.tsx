"use client";

import { useState } from "react";
import Image from "next/image";
import { ExternalLink, Play } from "lucide-react";
import { driveRecordingLinks } from "@/lib/lms/drive-recording";

export default function DriveRecording({ url, thumbnail, title }: {
  url?: string;
  thumbnail?: string;
  title: string;
}) {
  const [playing, setPlaying] = useState(false);
  const links = url && driveRecordingLinks(url);
  if (!links) return null;

  return <section aria-label="Google Drive recording">
    <h3>Google Drive recording</h3>
    <div className="pwd-replay-grid">
      <button type="button" className="pwd-replay-card" aria-expanded={playing} onClick={() => setPlaying(!playing)}>
        <span className="pwd-replay-art">
          <Image src={thumbnail || "/images/training/hero.webp"} alt="" width={960} height={540} unoptimized />
          <span className="pwd-replay-play"><Play size={28} fill="currentColor" aria-hidden="true" /></span>
        </span>
        <span className="pwd-replay-caption"><strong>{playing ? "Hide player" : "Watch on Google Drive"}</strong></span>
      </button>
    </div>
    {playing && <div className="pwd-replay-player">
      <iframe src={links.preview} title={`${title} recording on Google Drive`}
        className="lms-video" style={{ minHeight: 200 }} allow="fullscreen" allowFullScreen
        referrerPolicy="no-referrer" />
    </div>}
    <p className="lms-muted">If the player asks for access, open the recording in Drive and sign in with the Google account your instructor shared it with.</p>
    <a className="lms-text" href={links.view} target="_blank" rel="noopener noreferrer">
      Open in Google Drive <ExternalLink size={14} aria-hidden="true" />
    </a>
  </section>;
}

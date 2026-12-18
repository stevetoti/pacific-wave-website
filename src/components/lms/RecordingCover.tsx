import Image from "next/image";
import { Play } from "lucide-react";

type RecordingCoverProps = {
  startsAt?: string | null;
  language: string;
  title: string;
  artwork?: string;
  label: string;
  playLabel: string;
  disabled: boolean;
  onPlay: () => void;
};

export default function RecordingCover({
  startsAt,
  title,
  artwork,
  language,
  label,
  playLabel,
  disabled,
  onPlay,
}: RecordingCoverProps) {
  const date = startsAt && new Intl.DateTimeFormat(language === "fr" ? "fr-FR" : "en-GB", {
    timeZone: "Pacific/Efate",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(startsAt));

  return (
    <button
      type="button"
      className="lms-replay-cover"
      aria-label={[title, label, date, playLabel].filter(Boolean).join(" · ")}
      disabled={disabled}
      onClick={onPlay}
    >
      {artwork && (
        <Image
          className="lms-replay-artwork"
          src={artwork}
          alt=""
          fill
          unoptimized
          sizes="(max-width: 700px) 100vw, 850px"
        />
      )}
      <span className="lms-replay-copy">
        <span className="lms-replay-status">{label}</span>
        <strong>{title}</strong>
        {date && <time dateTime={startsAt ?? undefined}>{date}</time>}
      </span>
      <span className="lms-replay-play" aria-hidden="true"><Play /></span>
    </button>
  );
}

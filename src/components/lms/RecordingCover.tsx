import Image from "next/image";
import { Play } from "lucide-react";

type RecordingCoverProps = {
  startsAt?: string | null;
  language: string;
  label: string;
  playLabel: string;
  disabled: boolean;
  onPlay: () => void;
};

export default function RecordingCover({
  startsAt,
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
      aria-label={[label, date, playLabel].filter(Boolean).join(" · ")}
      disabled={disabled}
      onClick={onPlay}
    >
      <span className="lms-replay-copy">
        <span className="lms-replay-brand">
          <Image src="/images/training/pwd-logo.png" alt="" width={28} height={28} />
          Pacific Wave Digital
        </span>
        <strong>{label}</strong>
        {date && <time dateTime={startsAt ?? undefined}>{date}</time>}
      </span>
      <span className="lms-replay-play" aria-hidden="true"><Play /></span>
    </button>
  );
}

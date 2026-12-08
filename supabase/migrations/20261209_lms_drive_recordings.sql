ALTER TABLE public.pwd_lms_lessons
  ADD COLUMN IF NOT EXISTS drive_recording_url text NOT NULL DEFAULT '';

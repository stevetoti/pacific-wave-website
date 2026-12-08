const identifier = /^[A-Za-z0-9_-]{8,200}$/;

/** Accept only direct Google Drive file links and rebuild the viewer URLs. */
export function driveRecordingLinks(value: string) {
  try {
    const url = new URL(value.trim());
    if (url.origin !== "https://drive.google.com" || url.username || url.password) return null;
    const pathId = url.pathname.match(/^\/file\/d\/([^/]+)(?:\/(?:view|preview))?\/?$/)?.[1];
    const id = pathId ?? (["/open", "/uc"].includes(url.pathname) ? url.searchParams.get("id") : null);
    const resourceKey = url.searchParams.get("resourcekey");
    if (!id || !identifier.test(id) || (resourceKey !== null && !identifier.test(resourceKey))) return null;
    const base = `https://drive.google.com/file/d/${id}`;
    const query = resourceKey ? `?resourcekey=${resourceKey}` : "";
    return { view: `${base}/view${query}`, preview: `${base}/preview${query}` };
  } catch {
    return null;
  }
}

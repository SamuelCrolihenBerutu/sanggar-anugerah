const ID_PATTERN = /^[\w-]{11}$/;

/** Mengambil ID video dari berbagai bentuk link YouTube (atau ID langsung). */
export function getYouTubeId(input: string): string | null {
  const value = (input ?? "").trim();
  if (!value) return null;
  if (ID_PATTERN.test(value)) return value;

  try {
    const url = new URL(value);
    const host = url.hostname.replace(/^(www|m)\./, "");

    if (host === "youtu.be") {
      const id = url.pathname.slice(1).split("/")[0];
      return ID_PATTERN.test(id) ? id : null;
    }

    if (host === "youtube.com" || host === "youtube-nocookie.com") {
      const v = url.searchParams.get("v");
      if (v && ID_PATTERN.test(v)) return v;
      const match = url.pathname.match(/^\/(?:embed|shorts|live|v)\/([\w-]{11})/);
      if (match) return match[1];
    }
  } catch {
    // bukan URL yang valid
  }
  return null;
}
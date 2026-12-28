/**
 * URLs of the site before the November 2026 rebuild, still in Google's index and in old links:
 * /clips/<cuid> (now /clip/<uuid>) and /streamers/<name> (now /c/<handle>). Old clips weren't
 * imported, so there is no old-to-new clip map: they answer 404 until one exists.
 */
const OLD_CLIP = /^\/clips\/c[a-z0-9]{24}\/?$/;
const OLD_STREAMER = /^\/streamers\/([^/]+)\/?$/;

export type LegacyUrl = { kind: "clip" } | { kind: "streamer"; name: string };

export function parseLegacyUrl(pathname: string): LegacyUrl | null {
  if (OLD_CLIP.test(pathname)) return { kind: "clip" };
  const name = OLD_STREAMER.exec(pathname)?.[1];
  return name ? { kind: "streamer", name: name.toLowerCase() } : null;
}

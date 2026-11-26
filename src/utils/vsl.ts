export type VideoSourceKind = 'embed' | 'direct' | 'placeholder';

export function getEmbedUrl(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (
      parsed.hostname.includes('youtube.com') ||
      parsed.hostname.includes('youtu.be')
    ) {
      const videoId = parsed.hostname.includes('youtu.be')
        ? parsed.pathname.slice(1)
        : parsed.searchParams.get('v');
      if (videoId) {
        return `https://www.youtube.com/embed/${videoId}?rel=0`;
      }
    }
    if (parsed.hostname.includes('vimeo.com')) {
      const videoId = parsed.pathname.split('/').filter(Boolean).pop();
      if (videoId) {
        return `https://player.vimeo.com/video/${videoId}`;
      }
    }
  } catch {
    return null;
  }
  return null;
}

export function getVideoSourceKind(url: string | null): VideoSourceKind {
  if (!url || !url.trim()) {
    return 'placeholder';
  }
  return getEmbedUrl(url) ? 'embed' : 'direct';
}

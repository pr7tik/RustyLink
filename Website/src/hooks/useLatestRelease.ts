import { useEffect, useState } from 'react';
import {
  FALLBACK_RELEASE,
  RELEASE_API_URL,
  type ReleaseAssetInfo,
  type ReleaseInfo,
} from '../data/releases';

interface GitHubReleaseAsset {
  name?: string;
  size?: number;
  browser_download_url?: string;
}

interface GitHubReleaseResponse {
  tag_name?: string;
  published_at?: string;
  html_url?: string;
  assets?: GitHubReleaseAsset[];
}

export function useLatestRelease(): ReleaseInfo {
  const [release, setRelease] = useState<ReleaseInfo>(FALLBACK_RELEASE);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchRelease() {
      try {
        const res = await fetch(RELEASE_API_URL, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        });
        if (!res.ok) return;

        const data = (await res.json()) as GitHubReleaseResponse;
        if (!data.tag_name) return;

        const mergedAssets: Record<string, ReleaseAssetInfo> = { ...FALLBACK_RELEASE.assets };
        if (Array.isArray(data.assets)) {
          for (const asset of data.assets) {
            if (asset.name && typeof asset.size === 'number' && asset.browser_download_url) {
              mergedAssets[asset.name] = {
                name: asset.name,
                sizeBytes: asset.size,
                downloadUrl: asset.browser_download_url,
              };
            }
          }
        }

        setRelease({
          tag: data.tag_name,
          publishedAt: data.published_at ?? null,
          htmlUrl: data.html_url || FALLBACK_RELEASE.htmlUrl,
          isLive: true,
          assets: mergedAssets,
        });
      } catch {
        // Keep static fallback silently on offline / rate-limit / abort
      }
    }

    void fetchRelease();
    return () => controller.abort();
  }, []);

  return release;
}

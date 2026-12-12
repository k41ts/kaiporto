import type { MetadataRoute } from "next";
import { SITE_URL, fundchainProject, profile, projects } from "@/content/site";

const abs = (path: string) => `${SITE_URL}${path}`;

/**
 * Sitemap plus <image:image> per halaman, supaya Google Images menemukan foto
 * dan screenshot langsung dari URL aslinya (bukan cuma lewat /_next/image).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  // Screenshot berisi artwork pihak lain nggak didaftarkan: lisensinya bukan punya gw.
  const allShots = projects.filter((p) => !p.thirdPartyArt).flatMap((p) => p.shots.map((s) => abs(s.src)));
  return [
    {
      url: SITE_URL,
      changeFrequency: "monthly",
      priority: 1,
      images: [abs(profile.photo.src), abs(profile.portrait.src), abs(fundchainProject.shots[0].src)],
    },
    { url: `${SITE_URL}/work`, changeFrequency: "monthly", priority: 0.9, images: allShots },
    {
      url: `${SITE_URL}/work/fundchain`,
      changeFrequency: "monthly",
      priority: 0.8,
      images: fundchainProject.shots.map((s) => abs(s.src)),
    },
    { url: `${SITE_URL}/license`, changeFrequency: "yearly", priority: 0.3 },
  ];
}

import type { Metadata } from "next";
import { Contact } from "@/components/site/Contact";
import { Nav } from "@/components/site/Nav";
import { profile } from "@/content/site";

/**
 * Syarat pakai foto dan screenshot. Ditautkan dari kolom `license` dan
 * `acquireLicensePage` di JSON-LD gambar (layout.tsx), yang diminta Google Images.
 */
export const metadata: Metadata = {
  title: "Image license",
  description: `Terms for using photos of ${profile.name} and the product screenshots on this site.`,
  alternates: { canonical: "/license" },
};

export default function LicensePage() {
  return (
    <>
      <Nav page="other" />
      <main id="main">
        <header className="wtop">
          <div className="wrap">
            <span className="eyebrow">Image license</span>
            <h1>Using photos from this site</h1>
            <p>
              All photos of {profile.name} and all product screenshots on this site are © {profile.name}. All rights reserved. The exceptions are the anime artwork in the Kainime screenshots and the album covers and artist photos in the HakaiMusic screenshots, which belong to their owners and are not covered here.
            </p>
            <p>
              You may share a link to any page here, and journalists, event organisers and clients may use the profile photo
              to introduce or credit me, as long as you credit &ldquo;{profile.name}&rdquo; and do not edit the photo.
            </p>
            <p>
              For any other use, such as advertising, products, or edited versions, email me at{" "}
              <a href={`mailto:${profile.email}`}>{profile.email}</a> first and tell me where and how it will appear.
            </p>
          </div>
        </header>
      </main>
      <Contact />
    </>
  );
}

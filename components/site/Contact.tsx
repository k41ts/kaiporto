import { CopyEmail } from "@/components/site/CopyEmail";
import { Download, GitHub, LinkedIn } from "@/components/site/icons";
import { credits, profile } from "@/content/site";

/** Ajakan kontak dan footer, dipakai di beranda dan halaman Work. */
export function Contact() {
  return (
    <>
      <section className="sec tight" id="contact" aria-labelledby="contact-title">
        <div className="wrap">
          <div className="cta" data-rv>
            <div>
              <span className="eyebrow">Contact</span>
              <h2 id="contact-title">Building something? Let&apos;s talk.</h2>
              <p>I&apos;m open to freelance projects and technical partnerships: web apps, Android, and backends, from the first plan to production. Email me what you&apos;re building and where it stands, and I&apos;ll reply with how I can help.</p>
            </div>
            <div className="mailbox">
              <div className="mailrow">
                <span>{profile.email}</span>
                <CopyEmail className="btn primary sm" label="Copy" />
              </div>
              <div className="acts">
                <a className="btn sm" href={profile.cv} download>Download CV <Download size={14} /></a>
                <a className="btn sm" href={profile.linkedin} target="_blank" rel="noopener"><LinkedIn size={14} /> LinkedIn</a>
                <a className="btn sm" href={profile.github} target="_blank" rel="noopener"><GitHub size={14} /> GitHub</a>
              </div>
            </div>
          </div>
        </div>
      </section>
      <footer className="foot">
        <div className="wrap">
          <span>© 2026 {profile.name} · {profile.location}</span>
          <nav aria-label="Elsewhere">
            <a href={profile.linkedin} target="_blank" rel="noopener">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noopener">GitHub</a>
            <a href={profile.instagram} target="_blank" rel="noopener">Instagram</a>
          </nav>
          <p>{credits}</p>
        </div>
      </footer>
    </>
  );
}

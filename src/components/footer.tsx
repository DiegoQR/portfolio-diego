import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { profile } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="page-width flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-lg font-semibold">{profile.name}</p>
          <a className="text-link break-all" href={`mailto:${profile.email}`} target="_blank" rel="noopener noreferrer">{profile.email}</a>
          <p className="mt-5 text-sm text-muted">© {import.meta.env.BUILD_YEAR} {profile.fullName}</p>
        </div>
        <ul className="flex gap-6" aria-label="Social profiles">
          {profile.socialLinks.map(({ label, url }) => {
            const SocialIcon = label === 'LinkedIn' ? FaLinkedin : FaGithub;

            return (
              <li key={label}>
                <a className="text-link inline-flex items-center gap-2" href={url} target="_blank" rel="noopener noreferrer">
                  <SocialIcon size="1.25em" aria-hidden="true" focusable="false" />
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </footer>
  );
}

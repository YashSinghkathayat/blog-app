import { Link } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

// Inline SVG icons (lucide-react v1 doesn't export Github/Twitter)
const GithubIcon = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
  </svg>
);

const TwitterIcon = ({ size = 17 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const Footer = () => (
  <footer
    className="border-t mt-16"
    style={{ borderColor: 'var(--card-border)', background: 'var(--card)' }}
  >
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center"
               style={{ background: 'linear-gradient(135deg, var(--accent), var(--accent2))' }}>
            <BookOpen size={14} className="text-white" />
          </div>
          <span className="font-bold text-lg"
                style={{ background: 'linear-gradient(90deg, var(--accent), var(--accent2))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            BlogSpace
          </span>
        </Link>

        <nav className="flex flex-wrap items-center gap-6">
          {[['/', 'Home'], ['/blogs', 'Blogs'], ['/login', 'Sign In']].map(([to, label]) => (
            <Link key={to} to={to} className="text-sm transition-opacity hover:opacity-100"
                  style={{ color: 'var(--text-muted)' }}>
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href="https://github.com" target="_blank" rel="noreferrer"
             className="p-2 rounded-lg transition-opacity hover:opacity-80"
             style={{ color: 'var(--text-muted)', background: 'rgba(255,255,255,0.05)' }}>
            <GithubIcon size={17} />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noreferrer"
             className="p-2 rounded-lg transition-opacity hover:opacity-80"
             style={{ color: 'var(--text-muted)', background: 'rgba(255,255,255,0.05)' }}>
            <TwitterIcon size={17} />
          </a>
        </div>
      </div>

      <div className="mt-8 border-t pt-6 text-center text-xs" style={{ borderColor: 'var(--card-border)', color: 'var(--text-muted)' }}>
        © {new Date().getFullYear()} BlogSpace. Built with React + Spring Boot.
      </div>
    </div>
  </footer>
);

export default Footer;

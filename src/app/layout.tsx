import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Lumière Hair | Herramientas de Peluquería Profesionales',
  description: 'Descubre nuestra colección premium de planchas, secadores y rizadores profesionales. Tecnología avanzada para el cuidado de tu cabello con resultados de salón.',
  keywords: 'planchas de pelo, secadores profesionales, rizadores, herramientas de peluquería, cuidado del cabello, Lumière Hair',
  openGraph: {
    title: 'Lumière Hair | Herramientas de Peluquería Profesionales',
    description: 'Equipamiento premium para profesionales y amantes del cuidado del cabello.',
    type: 'website',
    locale: 'es_ES',
    siteName: 'Lumière Hair',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>
        <header className="header">
          <div className="container header-content">
            <div className="logo">LUMIÈRE</div>
            <nav>
              <ul style={{ display: 'flex', gap: '2rem' }}>
                <li><a href="#inicio">Inicio</a></li>
                <li><a href="#productos">Productos</a></li>
                <li><a href="#beneficios">Beneficios</a></li>
              </ul>
            </nav>
          </div>
        </header>
        {children}
        <footer className="footer">
          <div className="container">
            <div className="footer-content">
              <div>
                <div className="logo" style={{ marginBottom: '1rem' }}>LUMIÈRE</div>
                <p className="footer-text">Elevando el estándar del estilismo profesional con tecnología de vanguardia y diseño excepcional.</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <h4 style={{ color: '#fff', marginBottom: '1rem', fontFamily: 'var(--font-serif)' }}>Contacto</h4>
                <p className="footer-text">info@lumierehair.com</p>
                <p className="footer-text">+34 900 123 456</p>
              </div>
            </div>
            <div className="footer-bottom">
              &copy; {new Date().getFullYear()} Lumière Hair. Todos los derechos reservados.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}

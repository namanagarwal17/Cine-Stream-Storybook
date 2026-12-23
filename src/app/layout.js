import { Navbar } from '../components/Navbar';
import { StoreProvider } from '../store/StoreProvider';
import './globals.css';

export const metadata = {
  title: 'Cine-Stream | Movie Discovery',
  description:
    'Netflix-inspired movie discovery application powered by Next.js 15 App Router, Redux Toolkit, and the OMDb REST API.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <div className="app-shell">
            <Navbar />
            <main className="main-content">{children}</main>
            <footer className="footer">
              <p>
                Cine-Stream &bull; Powered by OMDb REST API &bull; Prodesk
                Sprint 10
              </p>
            </footer>
          </div>
        </StoreProvider>
      </body>
    </html>
  );
}

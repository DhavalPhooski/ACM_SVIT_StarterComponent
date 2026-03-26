import Link from 'next/link';
import './globals.css'; // Your standard CSS file
import Navbar from './components/Navbar';

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar />

        <main className="main-content">
          {children}
        </main>

        <footer className="site-footer">
          <div className="contact-details">
            <h3>Contact Us</h3>
            <p>Email: acm@svitvasad.ac.in</p>
            <p>Location: S.V.I.T Anand Campus</p>
          </div>
          <p>© 2026 ACM SVIT Student Chapter. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
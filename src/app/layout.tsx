import './globals.css';
import '../styles/ricos.css'; // rich content css
import Nav from './components/nav/Nav';
import { Montserrat } from 'next/font/google';

/**
 * RootLayout
 * Layout for nested navigation
 *
 * Content:
 *
 * - Static Nav component
 *
 * - Dynamic page/child component
 *
 * - Static Footer component
 *
 * @param children - ReactNode
 *
 * @prop children = ReactNode
 *
 */

/* Load Inter font and expose it as a CSS variable */
// const inter = Inter({
//   subsets: ['latin'],
//   variable: '--font-inter',
// });

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={montserrat.variable}>
      <body className="m-auto flex min-h-screen max-w-600 flex-col">
        <a
          href="#main"
          className="sr-only z-100 bg-white p-8 text-black focus:not-sr-only focus:absolute focus:top-4 focus:left-4"
        >
          Skip to main content
        </a>
        <Nav />
        <main id="main" className="flex-1">
          {children}
        </main>
      </body>
    </html>
  );
}

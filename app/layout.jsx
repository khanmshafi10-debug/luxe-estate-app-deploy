import './home.css';
import './pages.css';
import HydrationErrorBoundary from './components/HydrationErrorBoundary';

export const metadata = {
  title: 'LUXE ESTATE | AI Enhanced Luxury Properties',
  description:
    "The world's most exclusive luxury real estate platform. Discover extraordinary villas, penthouses, private islands, and estates worldwide.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning translate="no">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1.0" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="/luxury.css" />
        <link rel="stylesheet" href="/robot-chat.css" />
      </head>
      <body className="intro-active" suppressHydrationWarning>
        <HydrationErrorBoundary>
          {children}
        </HydrationErrorBoundary>
      </body>
    </html>
  );
}

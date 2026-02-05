import type {Metadata} from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FlightPath Puzzle - The Aviation Wordle',
  description: 'Deduce the origin and destination of a live flight in this geoguessing challenge.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased bg-background min-h-screen text-foreground">
        {children}
      </body>
    </html>
  );
}
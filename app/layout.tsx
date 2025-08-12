import './globals.css';
import type { Metadata } from 'next';
import { Poppins } from 'next/font/google';

const poppins = Poppins({ 
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-poppins',
});

export const metadata: Metadata = {
  title: 'Centre Mouad Privé - Formation Linguistique & Soutien Scolaire à Salé',
  description: 'Centre de formation linguistique et soutien scolaire à Salé. Cours de français, anglais, espagnol, allemand, calcul mental et soutien scolaire pour tous les âges.',
  keywords: 'formation, langues, soutien scolaire, Salé, Maroc, français, anglais, espagnol, allemand, calcul mental',
  authors: [{ name: 'Centre Mouad Privé' }],
  openGraph: {
    title: 'Centre Mouad Privé - Formation Linguistique & Soutien Scolaire',
    description: 'Centre de formation linguistique et soutien scolaire à Salé',
    type: 'website',
    locale: 'fr_FR',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={poppins.variable}>
      <body className={`${poppins.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
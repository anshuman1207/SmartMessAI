import '../app/globals.css';
import type { AppProps } from 'next/app';
import { Inter, Playfair_Display, Noto_Sans_Devanagari } from 'next/font/google';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });
const hindi = Noto_Sans_Devanagari({ subsets: ['devanagari'], variable: '--font-hindi' });

export default function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${inter.variable} ${playfair.variable} ${hindi.variable} font-sans`}>
      <Component {...pageProps} />
    </div>
  );
}

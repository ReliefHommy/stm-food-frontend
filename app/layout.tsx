//app/layout.tsx




import CookieNotice from '@/components/CookieNotice';
import { CartProvider } from './context/CartContext';
import './globals.css';

export const metadata = {
  title: {
    default: 'Somtam Market | Play & Learn Thai Culture, Language & Business',
    template: '%s | Somtam Market'
  },
  description: 'Play free browser-based mini-games to learn Thai culture, food, and wellness, plus interactive Thai Swedish language, Swedish business, and accounting games. No downloads required.',
  keywords: ['Somtam Market',
    'browser games',
    'learn through play',
    'Thai culture games',
    'Thai food game',
    'Thai wellness',
    'Thai Swedish language game',
    'learn Swedish business',
    'accounting game',
    'edutainment hub',],
    openGraph: {
    title: 'Somtam Market | Play & Learn Thai Culture, Language & Business',
    description:
      'Explore free browser games blending Thai culture, food, and wellness with Thai Swedish language, Swedish business, and accounting fundamentals.',
    url: 'https://www.somtammarket.com',
    siteName: 'Somtam Market',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Somtam Market | Cultural & Learning Browser Game Hub',
    description:
      'Play cozy mini-games to master Thai food & wellness, Thai Swedish language, Swedish business, and accounting.',
  },
};



export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
 
      <body className="flex flex-col min-h-screen">
               <main className="flex-grow">

</main>
 <CookieNotice />

       <CartProvider>{children}</CartProvider>
        </body>
    </html>
  );
}








     


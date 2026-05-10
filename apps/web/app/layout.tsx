import type {Metadata} from 'next';
import './globals.css';
import { Navbar } from '@/components/navbar';
import { Geist } from "next/font/google";
import { cn } from "@/lib/utils";

import { ThemeProvider } from '@/components/theme-provider';
import { AuthProvider } from '@/lib/auth-provider';
import { WishlistProvider } from '@/lib/wishlist-context';
import { StoreProvider } from '@/lib/store-context';
import { TooltipProvider } from '@/components/ui/tooltip';
import { CartProvider } from '@/lib/cart-context';
import { CookieConsent } from '@/components/cookie-consent';
import { Footer } from '@/components/footer';

const geist = Geist({subsets:['latin'],variable:'--font-sans'});

export const metadata: Metadata = {
  title: 'Solo Risk Digital Shop',
  description: 'Premium digital assets and custom software solutions.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)} suppressHydrationWarning>
      <body suppressHydrationWarning className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <AuthProvider>
            <TooltipProvider>
              <WishlistProvider>
                <StoreProvider>
                  <CartProvider>
                    <Navbar />
                    <div className="flex flex-col min-h-screen">
                      {children}
                    </div>
                    <Footer />
                    <CookieConsent />
                  </CartProvider>
                </StoreProvider>
              </WishlistProvider>
            </TooltipProvider>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}

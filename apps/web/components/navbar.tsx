'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'motion/react';
import { FiMenu, FiX, FiShoppingCart, FiUser, FiZap, FiSun, FiMoon, FiHeart, FiLogOut, FiShield } from 'react-icons/fi';
import { useTheme } from 'next-themes';
import { cn } from '@/lib/utils';
import { Button, buttonVariants } from '@/components/ui/button';
import { useCart } from '@/lib/cart-context';
import { useAuth } from '@/lib/auth-provider';
import { CATEGORIES } from '@/lib/data';
import Image from 'next/image';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/product' },
  { label: 'Ai Content', href: '/ai-content' },
  { label: 'Hire Us', href: '/solution' },
  { label: 'About', href: '/about' },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { theme, setTheme } = useTheme();
  const pathname = usePathname();

  const { totalItems } = useCart();
  const { user, profile, role, signOut } = useAuth();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  useEffect(() => {
    requestAnimationFrame(() => setMounted(true));
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isAdminRoute = pathname?.startsWith('/admin');
  if (isAdminRoute) return null;

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b',
        scrolled
          ? 'bg-background/80 backdrop-blur-xl border-border/40 py-3'
          : 'bg-transparent border-transparent py-5'
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-1.5 md:gap-2 group shrink-0">
          <div className="size-7 md:size-8 rounded-lg bg-foreground text-background flex items-center justify-center font-bold text-lg md:text-xl group-hover:scale-110 transition-transform">
            S
          </div>
          <span className="font-black tracking-tighter text-lg md:text-xl">SOLO RISK</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <div key={`nav-container-${link.href}`} className="relative group/nav-item">
              <Link
                href={link.href}
                className={cn(
                  'px-4 py-2 text-sm font-medium rounded-full transition-all relative inline-flex items-center gap-1',
                  pathname === link.href || (link.label === 'Products' && pathname.startsWith('/product'))
                    ? 'text-foreground bg-secondary/20'
                    : 'text-muted-foreground hover:text-foreground hover:bg-secondary/10'
                )}
              >
                {link.label}
                {(pathname === link.href || (link.label === 'Products' && pathname.startsWith('/product'))) && (
                  <motion.div
                    layoutId="active-nav"
                    className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-foreground"
                  />
                )}
              </Link>

              {/* Products Dropdown */}
              {link.label === 'Products' && (
                <div className="absolute top-full left-0 pt-4 opacity-0 invisible group-hover/nav-item:opacity-100 group-hover/nav-item:visible transition-all duration-300 translate-y-2 group-hover/nav-item:translate-y-0 z-[60]">
                  <div className="w-[600px] bg-background/80 backdrop-blur-2xl border border-border/40 rounded-[2.5rem] shadow-2xl p-8 grid grid-cols-2 gap-8 ring-1 ring-black/5 dark:ring-white/5">
                    <div className="flex flex-col gap-6">
                      <div className="space-y-1">
                        <h3 className="text-[10px] font-black uppercase tracking-widest text-primary">Discover</h3>
                        <p className="text-xl font-black tracking-tight uppercase">Categories</p>
                      </div>
                      <div className="grid gap-2">
                        {CATEGORIES.map((cat) => (
                          <Link
                            key={`nav-cat-${cat.name}`}
                            href={`/product?category=${encodeURIComponent(cat.name)}`}
                            className="group/cat-item flex flex-col p-4 rounded-2xl hover:bg-secondary/50 transition-all border border-transparent hover:border-border/40"
                          >
                            <span className="font-bold text-sm group-hover/cat-item:text-primary transition-colors">{cat.name}</span>
                            <span className="text-[10px] text-muted-foreground line-clamp-1">{cat.description}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-6 bg-secondary/20 rounded-[1.5rem] p-6 justify-between">
                      <div className="space-y-4">
                        <div className="size-12 rounded-2xl bg-foreground text-background flex items-center justify-center font-bold text-2xl">
                          S
                        </div>
                        <div className="space-y-2">
                          <h4 className="font-black uppercase tracking-tight">Need a Custom Solution?</h4>
                          <p className="text-xs text-muted-foreground leading-relaxed">
                            Beyond templates, we build high-performance software tailored to your specific workflow.
                          </p>
                        </div>
                      </div>
                      <Link 
                        href="/solution"
                        className="inline-flex items-center justify-center h-12 px-6 rounded-xl bg-foreground text-background text-xs font-black uppercase tracking-widest hover:scale-[1.02] active:scale-[0.98] transition-all"
                      >
                        View Services
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Actions - Combined some on smaller desktop/tablet */}
        <div className="hidden lg:flex items-center gap-2 lg:gap-3">
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon" 
              className="rounded-full"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {mounted && (theme === 'dark' ? <FiMoon className="size-5" /> : <FiSun className="size-5" />)}
              {!mounted && <div className="size-5" />}
            </Button>
            <Link 
              href="/wishlist" 
              className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full")}
            >
              <FiHeart className="size-5" />
            </Link>
          </div>
          <Link 
            href="/cart" 
            className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full relative")}
          >
            <FiShoppingCart className="size-5" />
            {mounted && totalItems > 0 && (
              <span className="absolute -top-1 -right-1 size-5 bg-primary text-primary-foreground text-[10px] font-black rounded-full flex items-center justify-center shadow-lg">
                {totalItems}
              </span>
            )}
          </Link>
          
          {user ? (
            <div className="relative">
              <button 
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className="size-10 rounded-full border border-border/40 overflow-hidden hover:ring-2 hover:ring-primary/20 transition-all flex items-center justify-center bg-secondary/50"
              >
                {profile?.avatar_url ? (
                  <Image src={profile.avatar_url} alt={profile.full_name || 'User'} width={40} height={40} referrerPolicy="no-referrer" />
                ) : (
                  <FiUser className="size-5" />
                )}
              </button>
              
              <AnimatePresence>
                {isUserMenuOpen && (
                  <>
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="fixed inset-0 z-40" 
                      onClick={() => setIsUserMenuOpen(false)}
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full right-0 mt-4 w-56 bg-background/80 backdrop-blur-2xl border border-border/40 rounded-2xl shadow-2xl p-2 z-50 overflow-hidden"
                    >
                      <div className="px-3 py-2 border-b border-border/40 mb-1">
                        <p className="text-xs font-black uppercase tracking-widest text-muted-foreground mb-1">Account</p>
                        <p className="font-bold truncate">{profile?.full_name || user.email}</p>
                      </div>
                      <Link 
                        href="/profile"
                        onClick={() => setIsUserMenuOpen(false)}
                        className="w-full flex items-center gap-2 px-3 py-2 text-sm font-semibold hover:bg-secondary/50 rounded-xl transition-colors mb-1"
                      >
                        <FiUser /> Profile
                      </Link>
                      {role === 'admin' && (
                        <Link 
                          href="/admin"
                          onClick={() => setIsUserMenuOpen(false)}
                          className="w-full flex items-center gap-2 px-3 py-2 text-sm font-semibold text-primary hover:bg-secondary/50 rounded-xl transition-colors mb-1"
                        >
                          <FiShield className="size-4" /> Admin Panel
                        </Link>
                      )}
                      <button 
                        onClick={() => { signOut(); setIsUserMenuOpen(false); }}
                        className="w-full flex items-center gap-2 px-3 py-2 text-sm font-semibold text-destructive hover:bg-destructive/5 rounded-xl transition-colors"
                      >
                        <FiLogOut /> Logout
                      </button>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link 
              href="/login" 
              className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full")}
            >
              <FiUser className="size-5" />
            </Link>
          )}
        </div>

        {/* Mobile Toggle & Actions */}
        <div className="flex items-center gap-2 lg:hidden">
          <Button 
            variant="ghost" 
            size="icon" 
            className="rounded-full hidden md:flex"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          >
            {mounted && (theme === 'dark' ? <FiSun className="size-5" /> : <FiMoon className="size-5" />)}
            {!mounted && <div className="size-5" />}
          </Button>
          <Link 
            href={user ? "/profile" : "/login"} 
            className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full bg-secondary/20")}
          >
            <FiUser className="size-5" />
          </Link>
          <Link 
            href="/cart" 
            className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "rounded-full relative bg-secondary/20")}
          >
            <FiShoppingCart className="size-5" />
            {mounted && totalItems > 0 && (
              <span className="absolute -top-1 -right-1 size-5 bg-primary text-primary-foreground text-[10px] font-black rounded-full flex items-center justify-center shadow-lg">
                {totalItems}
              </span>
            )}
          </Link>
          <Button
            variant="ghost" 
            size="icon"
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-full"
          >
            {isOpen ? <FiX className="size-6" /> : <FiMenu className="size-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-background border-b border-border/40 overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <Link
                  key={`mobile-nav-${link.href}`}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    'text-2xl font-bold tracking-tight py-2',
                    pathname === link.href ? 'text-primary' : 'text-muted-foreground'
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-6 border-t border-border/40 flex flex-col gap-4">
                <div className="flex items-center justify-between px-2">
                  <span className="text-sm font-medium text-muted-foreground uppercase tracking-widest text-[10px]">Theme</span>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="gap-2 rounded-xl"
                    onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                  >
                    {mounted && (theme === 'dark' ? (
                      <><FiSun className="size-4" /> Light Mode</>
                    ) : (
                      <><FiMoon className="size-4" /> Dark Mode</>
                    ))}
                  </Button>
                </div>
                <Link
                  href={user ? "/profile" : "/login"}
                  onClick={() => setIsOpen(false)}
                  className={cn(buttonVariants(), "flex items-center justify-center gap-2")}
                >
                  <FiUser /> Account
                </Link>
                {user && role === 'admin' && (
                  <Link
                    href="/admin"
                    onClick={() => setIsOpen(false)}
                    className={cn(buttonVariants({ variant: "outline" }), "flex items-center justify-center gap-2 text-primary border-primary/20 hover:bg-primary/5")}
                  >
                    <FiShield className="size-4" /> Admin Panel
                  </Link>
                )}
                <Link 
                  href="/wishlist"
                  onClick={() => setIsOpen(false)}
                  className={cn(buttonVariants({ variant: "outline" }), "gap-2")}
                >
                   <FiHeart /> Wishlist
                </Link>
                <Link 
                  href="/cart"
                  onClick={() => setIsOpen(false)}
                  className={cn(buttonVariants({ variant: "outline" }), "gap-2 relative justify-start")}
                >
                  <FiShoppingCart /> Cart
                  {mounted && totalItems > 0 && (
                    <span className="ml-auto size-5 bg-primary text-primary-foreground text-[10px] font-black rounded-full flex items-center justify-center">
                      {totalItems}
                    </span>
                  )}
                </Link>

                {user && (
                  <button
                    onClick={() => { signOut(); setIsOpen(false); }}
                    className={cn(buttonVariants({ variant: "destructive" }), "gap-2 mt-2")}
                  >
                    <FiLogOut /> Logout
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

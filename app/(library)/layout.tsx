import { Toaster } from 'sonner';
import Navbar from '@/components/navbar';
import SocialLinks from '@/components/social-links';

export default function LibraryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
     <div className="min-h-screen bg-background">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">{children}</main>
      <footer className="border-t border-border/60 py-6 text-center text-xs text-muted-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4">
          <SocialLinks />
          <p>পাঠশালা — নিজস্ব লাইব্রেরি ব্যবস্থাপনা</p>
        </div>
      </footer>
      <Toaster richColors position="top-center" />
    </div>
  );
}

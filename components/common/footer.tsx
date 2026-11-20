import Link from "next/link";
import { Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border/60 bg-surface/50">
      <div className="wrapper">
      
        {/* <div className="py-8 sm:py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        
            <div className="sm:col-span-2 lg:col-span-1">
              <h3 className="text-base font-semibold mb-2 text-foreground">BuildBoard</h3>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                A community for creators to share, discover, and celebrate what&apos;s being built.
              </p>
            </div>

       
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Product</h4>
              <ul className="space-y-2">
                <FooterLink href="/explore" label="Explore Products" />
                <FooterLink href="/submit" label="Submit Project" />
                <FooterLink href="/" label="Featured Launches" />
              </ul>
            </div>

        
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Community</h4>
              <ul className="space-y-2">
                <FooterLink href="/" label="About Us" />
                <FooterLink href="/explore" label="Trending" />
                <FooterLink href="/" label="Makers" />
              </ul>
            </div>

        
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">Buildboard</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Empowering independent builders, makers, and innovators to showcase real products to real users.
              </p>
            </div>
          </div>
        </div> */}

        {/* Bottom bar */}
        <div className="border-t border-border/60 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© 2026 BuildBoard. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with
            <Heart className="size-3 text-red-500 fill-red-500" />
            by Saiprasad
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <Link
        href={href}
        className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-150"
      >
        {label}
      </Link>
    </li>
  );
}

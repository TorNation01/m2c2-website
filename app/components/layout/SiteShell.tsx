import { CroLayer } from "@/app/components/cro/CroLayer";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 pb-16">{children}</main>
      <Footer />
      <CroLayer />
    </div>
  );
}

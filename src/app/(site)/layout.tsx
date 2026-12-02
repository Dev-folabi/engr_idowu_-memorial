import { Ambient } from "@/components/layout/Ambient";
import { Nav } from "@/components/layout/Nav";
import { Footer } from "@/components/layout/Footer";
import { Threshold, thresholdScript } from "@/components/layout/Threshold";
import { CandleProvider } from "@/components/candles/CandleProvider";
import { IconSprite } from "@/components/ui/Icon";
import { RevealObserver } from "@/components/ui/Reveal";
import { ToastProvider } from "@/components/ui/Toast";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: thresholdScript }} />
      <a className="skip" href="#main">Skip to content</a>
      <IconSprite />
      <Ambient />
      <ToastProvider>
        <CandleProvider>
          <Threshold />
          <Nav />
          <main id="main">{children}</main>
          <Footer />
        </CandleProvider>
      </ToastProvider>
      <RevealObserver />
    </>
  );
}

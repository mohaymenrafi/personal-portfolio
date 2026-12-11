import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import OceanBackground from "@/components/ocean/ocean-background";
import DepthGauge from "@/components/ocean/depth-gauge";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative isolate flex min-h-screen flex-col">
      <OceanBackground />
      <DepthGauge />
      <Header />
      <main className="flex-1 px-5 sm:px-8 lg:px-12">{children}</main>
      <Footer />
    </div>
  );
}

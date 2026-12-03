import PackageServicePage from "@/components/PackageServicePage";
import { serviceMetadata } from "@/lib/service-content";

// Bewust niet in Google: de site richt zich op webdesign. De pagina blijft
// bereikbaar via /prijzen voor wie Windows-software zoekt.
export const metadata = {
  ...serviceMetadata("windows"),
  robots: { index: false, follow: true },
};

export default function Page() {
  return <PackageServicePage category="windows" />;
}


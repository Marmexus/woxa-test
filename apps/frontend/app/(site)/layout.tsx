import Navbar from "@/components/ui/navbar";

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <div className="flex-1 py-8 px-8 lg:px-24">{children}</div>
    </div>
  );
}

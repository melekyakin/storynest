import { DashboardSidebar, MobileNav } from "@/components/dashboard/sidebar";
import { PlayfulBackground } from "@/components/ui/playful-background";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen relative">
      <PlayfulBackground variant="stars" />
      <DashboardSidebar />
      <main className="flex-1 pb-20 lg:pb-0 relative z-0">
        {children}
      </main>
      <MobileNav />
    </div>
  );
}

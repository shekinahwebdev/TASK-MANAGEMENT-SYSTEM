import { AppSidebar } from "@/components/AppSidebar";

import { SidebarProvider } from "@/components/ui/sidebar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="p-6 flex flex-col w-full text-[#8384b2] relative bg-blue-500/15 border border-blue-400/30">
      <SidebarProvider>
        <AppSidebar />
        <main className="px-4 w-full">{children}</main>
      </SidebarProvider>
    </div>
  );
}

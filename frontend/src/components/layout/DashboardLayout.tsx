import { Outlet } from "react-router";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { DashboardSidebar } from "@/features/dashboard/components/DashboardSidebar";

export const DashboardLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 flex max-w-[1400px] w-full mx-auto">
        <div className="hidden md:block">
          <DashboardSidebar />
        </div>
        <main className="flex-1 w-full min-w-0">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
};

import type { Metadata } from "next";
import { DashboardHeader } from "@/features/dashboard/components/dashboard-header";
import { DashboardHero } from "@/features/dashboard/components/dashboard-hero";

export const metadata: Metadata = {
  title: "Dashboard",
};

const Dashboard = () => {
  return (
    <>
      <DashboardHeader title="Overview" />
      <div className="flex flex-1 p-4">
        <DashboardHero />
      </div>
    </>
  );
};

export default Dashboard;

import { ReactNode } from "react";
import { DashboardHeader } from "./components/dashboardHeader";

export default function DashboardLayout({ children }: { children: ReactNode }) {
    return (
        <>
            <DashboardHeader />
            {children}
        </>
    )
}
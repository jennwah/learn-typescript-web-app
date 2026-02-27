"use client";

import { ProgressProvider } from "../../hooks/useProgress";
import Header from "./Header";
import Sidebar from "./Sidebar";
import XPNotification from "../ui/XPNotification";

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <ProgressProvider>
      <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
        <Header />
        <div className="flex">
          <Sidebar />
          <main className="flex-1 min-h-[calc(100vh-3.5rem)]">
            {children}
          </main>
        </div>
        <XPNotification />
      </div>
    </ProgressProvider>
  );
}

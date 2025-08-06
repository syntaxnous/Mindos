'use client';

import { Desktop } from "@/components/Desktop";
import { Taskbar } from "@/components/Taskbar";

export default function Home() {
  return (
    <main className="h-screen w-screen overflow-hidden bg-black">
      <Desktop />
      <Taskbar />
    </main>
  );
}

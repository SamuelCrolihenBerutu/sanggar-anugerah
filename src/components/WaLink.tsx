"use client";
import { openWhatsApp } from "@/lib/whatsapp";

export default function WaLink({
  message, className = "", children,
}: { message: string; className?: string; children: React.ReactNode }) {
  return (
    <button type="button" className={className} onClick={() => openWhatsApp(message)}>
      {children}
    </button>
  );
}

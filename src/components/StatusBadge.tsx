import type { Status } from "@/data/artworks";

const styles: Record<Status, string> = {
  Tersedia: "bg-ink text-alabaster",
  "Pre-Order": "border border-walnut text-walnut",
  Terjual: "bg-line text-stone",
};

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`inline-block rounded-full px-3 py-1 text-[11px] font-medium tracking-wide ${styles[status]}`}>
      {status}
    </span>
  );
}

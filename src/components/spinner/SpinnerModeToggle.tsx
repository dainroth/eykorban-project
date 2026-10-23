import Link from "next/link";

const MODES = [
  { id: "wheel", label: "Wheel", href: "/spinner/wheel" },
  { id: "slot", label: "Slot", href: "/spinner/slot" },
] as const;

export default function SpinnerModeToggle({
  active,
}: {
  active: (typeof MODES)[number]["id"];
}) {
  return (
    <div className="flex gap-2 bg-white border-4 border-ink rounded-2xl p-1.5 shadow-[4px_4px_0px_0px_rgba(45,45,45,1)]">
      {MODES.map((mode) =>
        mode.id === active ? (
          <div
            key={mode.id}
            className="bg-mint text-ink font-slackey px-6 py-2 rounded-xl"
          >
            {mode.label}
          </div>
        ) : (
          <Link
            key={mode.id}
            href={mode.href}
            className="bg-white text-ink font-slackey px-6 py-2 rounded-xl hover:bg-gray-100 transition-colors"
          >
            {mode.label}
          </Link>
        ),
      )}
    </div>
  );
}

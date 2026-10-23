const PLACEHOLDER = "Enter your spin...";

/** Title input that auto-stretches to fit its text */
export default function SpinnerTitleInput({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="relative group flex justify-center w-full px-4">
      {/* The Container that naturally grows with the text */}
      <div className="relative inline-flex flex-col items-center max-w-full">
        {/* GHOST ELEMENT: This creates the actual shape/width */}
        <span
          className="invisible font-slackey text-xl md:text-3xl px-8 md:px-10 py-3 whitespace-pre border-4 border-transparent"
          aria-hidden="true"
        >
          {value || PLACEHOLDER}
        </span>

        {/* ACTUAL INPUT: Sits exactly on top of the ghost */}
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={PLACEHOLDER}
          className="absolute inset-0 w-full h-full bg-sun text-ink font-slackey
           text-xl md:text-3xl px-8 md:px-10 py-3
           border-4 border-ink rounded-2xl
           shadow-[4px_4px_0px_0px_rgba(45,45,45,1)] md:shadow-[6px_6px_0px_0px_rgba(45,45,45,1)]
           text-center outline-none"
        />
      </div>
    </div>
  );
}

import { TriangleAlert } from "lucide-react";

/** Slim red alert: pack labels change over time, so a different label is not a fault. */
export default function LabelNotice({ className = "" }) {
  return (
    <div role="note" className={`flex w-fit max-w-md items-start gap-2 border-l-2 border-red-600 bg-red-600/10 px-3 py-2 text-left text-xs font-medium leading-normal text-warm ${className}`}>
      <TriangleAlert className="mt-px size-4 shrink-0 text-red-600" aria-hidden />
      <p>Product labels are changed from time to time by the company to prevent duplication.</p>
    </div>
  );
}

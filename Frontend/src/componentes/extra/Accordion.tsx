import { Minus, Plus } from "lucide-react";
import { useState } from "react";

interface Acordeon {
  title: any,
  children: any
}

export default function Accordion({ title, children }: Acordeon) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-sara-line">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center justify-between py-6 text-left font-sans text-[14px] font-semibold"
      >
        {title}
        {open ? <Minus size={20} strokeWidth={1.5} /> : <Plus size={20} strokeWidth={1.5} />}
      </button>
      {open && <div className="pb-6 text-[13px] leading-7 text-sara-stone">{children}</div>}
    </div>
  );
}
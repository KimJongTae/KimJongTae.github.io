import { MailIcon } from "lucide-react";
import Image from "next/image";
import { PrintButton } from "@/components/print-button";
import avatar from "@/data/avatar.jpg";
import { RESUME_DATA } from "@/data/resume-data";

export function Header() {
  const { name, nameEn, headline, email, stats } = RESUME_DATA;

  return (
    <header className="space-y-6 print:space-y-2">
      <div className="flex items-start justify-between gap-x-5">
        <div className="flex-1 space-y-2.5 print:space-y-1">
          <h1 className="text-[30px] font-bold leading-tight sm:text-[34px] print:text-[22px]">
            {name}{" "}
            <span className="whitespace-nowrap text-base font-normal text-muted-foreground print:text-[12px]">
              {nameEn}
            </span>
          </h1>
          <p className="text-pretty text-[15px] leading-relaxed text-body print:text-[11px]">
            {headline}
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1 print:pt-0">
            <a
              className="inline-flex h-9 items-center gap-1.5 rounded-md border px-3 text-sm text-body transition-colors hover:bg-muted hover:text-foreground print:h-auto print:border-0 print:p-0 print:text-[11px]"
              href={`mailto:${email}`}
            >
              <MailIcon className="size-4 print:size-3" aria-hidden="true" />
              {email}
            </a>
            <PrintButton />
          </div>
        </div>
        <Image
          className="h-32 w-24 shrink-0 rounded-lg bg-white object-cover ring-1 ring-border sm:h-40 sm:w-[120px] print:h-24 print:w-[72px]"
          src={avatar}
          alt={`${name} 증명사진`}
          preload={true}
        />
      </div>
      <dl className="grid grid-cols-3 divide-x border-y py-4 text-center print:py-1.5">
        {stats.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse gap-y-1 px-1">
            <dt className="text-xs text-muted-foreground print:text-[9.5px]">
              {label}
            </dt>
            <dd className="text-xl font-bold tabular-nums print:text-[14px]">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </header>
  );
}

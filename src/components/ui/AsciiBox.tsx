import { cn } from "@/lib/utils";

interface AsciiBoxProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "double";
}

export default function AsciiBox({
  title,
  children,
  className,
  variant = "default",
}: AsciiBoxProps) {
  return (
    <div
      className={cn(
        "relative p-6",
        variant === "double"
          ? "border-2 border-bbs-border"
          : "border border-bbs-border",
        className
      )}
    >
      {title && (
        <span className="absolute -top-3 left-4 bg-bbs-bg px-2 text-bbs-accent text-xs tracking-widest">
          ─[ {title} ]─
        </span>
      )}
      {children}
    </div>
  );
}

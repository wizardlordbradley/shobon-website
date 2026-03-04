interface BbsPostProps {
  number: number;
  name: string;
  date: string;
  id?: string;
  body: React.ReactNode;
  isOp?: boolean;
}

export default function BbsPost({
  number,
  name,
  date,
  id,
  body,
  isOp,
}: BbsPostProps) {
  return (
    <div className="border-b border-bbs-border/40 py-3 px-2 -mx-2 hover:bg-bbs-surface/50 transition-colors">
      <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-xs mb-2">
        <span className="text-bbs-accent font-bold">{number}</span>
        <span
          className={
            isOp ? "text-bbs-accent-bright font-bold" : "text-bbs-text"
          }
        >
          {name}
        </span>
        <span className="text-bbs-dim">{date}</span>
        {id && <span className="text-bbs-dim">ID:{id}</span>}
      </div>
      <div className="text-sm leading-relaxed pl-4 text-bbs-text">{body}</div>
    </div>
  );
}

import { Skeleton } from "./Skeleton";

export const CardSkeleton = () => (
  <div className="flex flex-col gap-3 rounded-xl border border-zinc-900 p-4">
    <Skeleton className="bg-[#111111] h-4 w-2/3" />
    <Skeleton className="bg-[#111111] h-3 w-1/3" />
    <div className="flex gap-2 pt-2">
      <Skeleton className="bg-[#111111] h-5 w-14 rounded-full" />
      <Skeleton className="bg-[#111111] h-5 w-14 rounded-full" />
    </div>
  </div>
);

export const CardsSkeleton = ({ count }: { count: number }) => (
  <>
    {Array.from({ length: count }, (_, i) => (
      <CardSkeleton key={i} />
    ))}
  </>
);

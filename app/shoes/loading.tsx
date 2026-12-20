import { SkeletonGrid } from "@/components/States";

export default function Loading() {
  return (
    <div className="sf-wrap" style={{ paddingTop: 24 }}>
      <div className="ps-skeleton" style={{ height: 14, width: 120, marginBottom: 12 }} />
      <div className="ps-skeleton" style={{ height: 44, width: "min(420px, 80%)", marginBottom: 32 }} />
      <SkeletonGrid count={8} />
    </div>
  );
}

import { discountPct, rs } from "@/lib/format";

export function Price({
  price,
  compareAt,
  className = "sf-price",
}: {
  price: number;
  compareAt: number | null;
  className?: string;
}) {
  const sale = discountPct(price, compareAt) !== null;
  return (
    <p className={`${className}${sale ? " sf-price--sale" : ""}`}>
      {sale && <span className="sf-visually-hidden">Sale price </span>}
      <span>{rs(price)}</span>
      {sale && (
        <s>
          <span className="sf-visually-hidden">Was </span>
          {rs(compareAt!)}
        </s>
      )}
    </p>
  );
}

import Link from "next/link";

/** Our own wordmark: plain type, condensed PREMIUM + accent slash + spaced SHOE. */
export function Logo({ name = "Premium Shoe" }: { name?: string }) {
  const [first, ...rest] = name.split(" ");
  return (
    <Link href="/" className="sf-logo" aria-label={`${name}, home`}>
      <b>{first}</b>
      {rest.length > 0 && (
        <>
          <i aria-hidden />
          <span>{rest.join(" ")}</span>
        </>
      )}
    </Link>
  );
}

import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap grid min-h-[100svh] place-items-center py-16">
      <div className="w-full max-w-xl bg-paper p-8 sm:p-12">
        <h1 className="t-display text-head">Page not found</h1>
        <p className="mt-6 max-w-[40ch] text-body">
          There is no page at this address. Every case study is listed on the home page.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link href="/" className="btn">
            Back to the home page
          </Link>
          <Link href="/#work" className="link">
            See the case studies
          </Link>
        </div>
      </div>
    </main>
  );
}

import Link from "next/link";

export default function PostsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        fontFamily: "var(--font-biz-udp-gothic), var(--font-geist-sans)",
      }}
      className="prose lg:px-12 p-6 pt-[4vh] w-full max-w-2xl"
    >
      {children}
      <footer className="flex flex-col h-64 justify-between items-start w-full">
        <Link href="/" className="text-lg text-gray-500 hover:text-gray-700">
          ← 投稿一覧に戻る
        </Link>
        <h1 className="text-sm font-thin text-gray-500">
          © blog.akikaki.net 2026{" "}
          <Link href="https://akikaki.net/">執筆者はこのひとです</Link>
        </h1>
      </footer>
    </div>
  );
}

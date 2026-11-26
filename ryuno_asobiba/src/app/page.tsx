import Link from "next/link";

const pages = [
  { href: "/tarkov-maps", label: "Tarkov Maps" },
  { href: "/obs-restart", label: "OBS再起動ツール" },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-wrap content-center items-center justify-center gap-4">
      {pages.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className="rounded-xl bg-gray-600 px-8 py-4 text-xl font-semibold text-white shadow-lg transition hover:bg-gray-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-800"
        >
          {label}
        </Link>
      ))}
    </div>
  );
}

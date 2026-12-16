import Link from "next/link";
import Journal from "@/components/Journal";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Journal | Ameen",
};

export default function JournalPage() {
  return (
    <main>
      <div className="mx-auto max-w-6xl px-6 pt-28">
        <Link href="/" className="text-sm font-semibold text-slate-500 hover:text-blue-600">
          ← Back to home
        </Link>
      </div>
      <Journal />
      <Footer />
    </main>
  );
}
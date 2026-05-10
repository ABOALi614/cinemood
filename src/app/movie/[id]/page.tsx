import Link from "next/link";
import { MovieDetailClient } from "@/components/movies/movie-detail-client";

type Props = { params: Promise<{ id: string }> };

export default async function MoviePage({ params }: Props) {
  const { id } = await params;
  const num = Number(id);
  if (!Number.isFinite(num)) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-black px-6 text-center text-zinc-400">
        Invalid film id.{" "}
        <Link className="mt-4 text-sky-400 underline" href="/">
          Home
        </Link>
      </div>
    );
  }
  return <MovieDetailClient id={num} />;
}

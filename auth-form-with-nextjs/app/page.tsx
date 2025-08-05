import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-24">
      <h2 className= "text-4xl font-semibold mb-5">Hello RHF & Zod </h2>
      <div className="flex gap-3">
        <Link
          href={"/auth/signup"}
          className="bg-red-500 py-2 px-4 rounded-md text-white "
        >
          新規登録
        </Link>
        <Link
          href={"/auth/login"}
          className="bg-green-500 py-2 px-4 rounded-md text-white "
        >
        ログイン
        </Link>
      </div>
    </main>
  );
}

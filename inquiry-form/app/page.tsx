import MailForm from "@/components/MailForm/MailForm";

export default function Home() {
  return (
      <main className="flex flex-col justify-center ">
        <h2 className="font-semibold text-2xl mb-4">お問い合わせフォーム</h2>
        <MailForm />
      </main>
  );
}

import SettlementStart from "./_components/SettlementStart";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col gap-6 p-6">
      <h1 className="text-xl font-semibold">N차 정산</h1>
      <SettlementStart />
    </main>
  );
}

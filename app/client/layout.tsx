import TopBar from "@/components/TopBar/TopBar";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <TopBar />

      <main>
        {children}
      </main>
    </div>
  );
}
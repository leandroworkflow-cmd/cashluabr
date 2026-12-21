import { ReactNode, useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export function PageShell({ children }: { children: ReactNode }) {
  const [search, setSearch] = useState("");
  return (
    <div className="flex min-h-screen flex-col">
      <Header search={search} onSearchChange={setSearch} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

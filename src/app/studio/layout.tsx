import { NavBar } from "@/components/layout/NavBar";

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavBar />
      <main className="pt-16">{children}</main>
    </>
  );
}

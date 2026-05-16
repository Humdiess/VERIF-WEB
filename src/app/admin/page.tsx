import { supabase } from "@/lib/supabase";
import { Certificate } from "@/types/certificate";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import AdminDashboardClient from "./admin-client";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard — PENS Cert",
  description: "Kelola dan monitor semua sertifikat yang diterbitkan.",
};

async function getCertificates(): Promise<Certificate[]> {
  const { data, error } = await supabase
    .from("certificates")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching certificates:", error);
    return [];
  }

  return (data as Certificate[]) || [];
}

export default async function AdminPage() {
  const certificates = await getCertificates();

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-muted/30">
        <AdminDashboardClient certificates={certificates} />
      </main>
      <Footer />
    </>
  );
}

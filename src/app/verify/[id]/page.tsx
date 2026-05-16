import { supabase } from "@/lib/supabase";
import { Certificate } from "@/types/certificate";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import VerifyPageClient from "./verify-client";

async function getCertificate(id: string): Promise<Certificate | null> {
  // Search by cert_id, certificate_number, or qr_token
  const { data, error } = await supabase
    .from("certificates")
    .select("*")
    .or(`cert_id.eq.${id},certificate_number.eq.${id},qr_token.eq.${id}`)
    .maybeSingle();

  if (error || !data) return null;
  return data as Certificate;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const certificate = await getCertificate(id);

  if (!certificate) {
    return {
      title: "Sertifikat Tidak Ditemukan — PENS Cert",
      description: "Sertifikat yang diminta tidak dapat ditemukan.",
    };
  }

  return {
    title: `${certificate.participant_name} — PENS Cert`,
    description: `Sertifikat terverifikasi untuk ${certificate.participant_name} — ${certificate.event}`,
  };
}

export default async function VerifyPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const certificate = await getCertificate(id);

  return (
    <>
      <Navbar />
      <main className="flex-1 py-12 px-6">
        <VerifyPageClient certificate={certificate} />
      </main>
      <Footer />
    </>
  );
}

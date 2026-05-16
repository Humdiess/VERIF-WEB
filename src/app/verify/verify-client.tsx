"use client";

import { useState } from "react";
import { Certificate } from "@/types/certificate";
import CertificateCard from "@/components/certificate-card";
import PdfModal from "@/components/pdf-modal";
import { motion } from "framer-motion";
import {
  ShieldX,
  Download,
  Eye,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";

interface VerifyPageClientProps {
  certificate: Certificate | null;
  hasQuery?: boolean;
}

export default function VerifyPageClient({
  certificate,
  hasQuery = true,
}: VerifyPageClientProps) {
  const [isPdfOpen, setIsPdfOpen] = useState(false);

  // No query param provided — shouldn't normally happen but handle gracefully
  if (!hasQuery) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-lg text-center py-20"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Beranda
        </Link>
      </motion.div>
    );
  }

  // Certificate NOT found
  if (!certificate) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-lg text-center py-20"
      >
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-danger-light">
          <ShieldX className="h-10 w-10 text-danger" />
        </div>
        <h1 className="text-2xl font-bold text-foreground">
          Sertifikat Tidak Ditemukan
        </h1>
        <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-sm mx-auto">
          ID sertifikat yang Anda masukkan tidak cocok dengan data di sistem kami.
          Silakan periksa kembali dan coba lagi.
        </p>
        <div className="mt-8 flex items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-white px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
          >
            <ArrowLeft className="h-4 w-4" />
            Coba Lagi
          </Link>
        </div>

        {/* Warning notice */}
        <div className="mt-10 mx-auto max-w-md rounded-2xl border border-amber-200 bg-warning-light p-4">
          <p className="text-xs text-amber-800 leading-relaxed">
            <strong>Peringatan:</strong> Jika Anda yakin sertifikat ini seharusnya
            valid, silakan hubungi organisasi penerbit secara langsung. Jangan
            percaya sertifikat yang tidak dapat diverifikasi.
          </p>
        </div>
      </motion.div>
    );
  }

  // Certificate FOUND
  return (
    <div className="mx-auto max-w-2xl">
      {/* Back button */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="mb-8"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Kembali ke Verifikasi
        </Link>
      </motion.div>

      {/* Certificate Details */}
      <CertificateCard certificate={certificate} />

      {/* Action Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3"
      >
        {certificate.pdf_url && (
          <>
            <button
              onClick={() => setIsPdfOpen(true)}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-border bg-white px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <Eye className="h-4 w-4" />
              Pratinjau PDF
            </button>
            <a
              href={certificate.pdf_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-foreground px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-foreground/90"
            >
              <Download className="h-4 w-4" />
              Unduh PDF
            </a>
          </>
        )}
      </motion.div>

      {/* PDF Modal */}
      {certificate.pdf_url && (
        <PdfModal
          isOpen={isPdfOpen}
          onClose={() => setIsPdfOpen(false)}
          pdfUrl={certificate.pdf_url}
          title={`${certificate.participant_name} — ${certificate.certificate_number}`}
        />
      )}
    </div>
  );
}

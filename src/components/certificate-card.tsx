"use client";

import { Certificate } from "@/types/certificate";
import { formatDate, getStatusColor, truncateHash } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  User,
  Hash,
  Calendar,
  Award,
  Briefcase,
  FileText,
  Key,
  QrCode,
  Copy,
  Check,
} from "lucide-react";
import { useState } from "react";

interface CertificateCardProps {
  certificate: Certificate;
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleCopy}
      className="ml-2 inline-flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground/40 transition-colors hover:bg-muted hover:text-muted-foreground shrink-0"
      title="Copy to clipboard"
    >
      {copied ? (
        <Check className="h-3 w-3 text-success" />
      ) : (
        <Copy className="h-3 w-3" />
      )}
    </button>
  );
}

export default function CertificateCard({ certificate }: CertificateCardProps) {
  const fields = [
    {
      icon: <User className="h-4 w-4" />,
      label: "Peserta",
      value: certificate.participant_name,
    },
    {
      icon: <Hash className="h-4 w-4" />,
      label: "Nomor Sertifikat",
      value: certificate.certificate_number,
      copyable: true,
    },
    {
      icon: <Award className="h-4 w-4" />,
      label: "Kegiatan",
      value: certificate.event,
    },
    {
      icon: <Briefcase className="h-4 w-4" />,
      label: "Peran",
      value: certificate.role,
    },
    {
      icon: <Calendar className="h-4 w-4" />,
      label: "Diterbitkan",
      value: formatDate(certificate.created_at),
    },
  ];

  const securityFields = [
    {
      icon: <FileText className="h-4 w-4" />,
      label: "SHA-256 Hash",
      value: certificate.sha256_hash,
      mono: true,
    },
    {
      icon: <Key className="h-4 w-4" />,
      label: "RSA Signature",
      value: certificate.rsa_signature,
      mono: true,
    },
    {
      icon: <QrCode className="h-4 w-4" />,
      label: "QR Token",
      value: certificate.qr_token,
      mono: true,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full"
    >
      {/* Status Header */}
      <div className="mb-5 flex items-center justify-center gap-3 px-4 sm:px-0">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-success-light shrink-0 sm:h-12 sm:w-12">
          <ShieldCheck className="h-5 w-5 text-success sm:h-6 sm:w-6" />
        </div>
        <div>
          <h2 className="text-base font-semibold text-foreground sm:text-lg">
            Sertifikat Terverifikasi
          </h2>
          <p className="text-xs text-muted-foreground sm:text-sm">
            Sertifikat ini asli dan valid
          </p>
        </div>
      </div>

      {/* Certificate Details */}
      <div className="rounded-none border-y border-border bg-white overflow-hidden sm:rounded-2xl sm:border">
        {/* Header */}
        <div className="border-b border-border px-6 py-4 flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">
            Detail Sertifikat
          </h3>
          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${getStatusColor(certificate.status)}`}
          >
            {certificate.status}
          </span>
        </div>

        {/* Info Fields */}
        <div className="divide-y divide-border">
          {fields.map((field) => (
            <div
              key={field.label}
              className="flex items-center gap-3 px-4 py-3.5 sm:gap-4 sm:px-6 sm:py-4"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted text-muted-foreground shrink-0 sm:h-9 sm:w-9">
                {field.icon}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-medium text-muted-foreground">
                  {field.label}
                </p>
                <p className="mt-0.5 text-sm font-medium text-foreground break-words">
                  {field.value}
                </p>
              </div>
              {field.copyable && <CopyButton text={field.value} />}
            </div>
          ))}
        </div>
      </div>

      {/* Security Information */}
      <div className="mt-3 rounded-none border-y border-border bg-white overflow-hidden sm:mt-4 sm:rounded-2xl sm:border">
        <div className="border-b border-border px-4 py-3.5 sm:px-6 sm:py-4">
          <h3 className="text-sm font-semibold text-foreground">
            Informasi Keamanan
          </h3>
        </div>
        <div className="divide-y divide-border">
          {securityFields.map((field) => (
            <div key={field.label} className="px-4 py-3.5 sm:px-6 sm:py-4">
              <div className="flex items-center gap-2.5 mb-2 sm:gap-3">
                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-muted text-muted-foreground shrink-0">
                  {field.icon}
                </div>
                <p className="text-xs font-medium text-muted-foreground">
                  {field.label}
                </p>
                <CopyButton text={field.value} />
              </div>
              <p className="font-mono text-[11px] text-foreground/70 break-all leading-relaxed pl-9 sm:text-xs sm:pl-10">
                {field.value || "—"}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

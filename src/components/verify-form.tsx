"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Search, ArrowRight, Loader2 } from "lucide-react";

export default function VerifyForm() {
  const [certId, setCertId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!certId.trim()) return;
    setIsLoading(true);
    router.push(`/verify?id=${certId.trim()}`);
  };

  return (
    <motion.form
      onSubmit={handleSubmit}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="w-full max-w-xl mx-auto"
    >
      <div className="relative group">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 -m-[1px]" />
        <div className="relative flex items-center rounded-2xl border border-border bg-white shadow-sm transition-shadow duration-300 group-focus-within:shadow-lg group-focus-within:border-gray-300">
          <Search className="ml-5 h-5 w-5 text-muted-foreground/50 shrink-0" />
          <input
            type="text"
            value={certId}
            onChange={(e) => setCertId(e.target.value)}
            placeholder="Masukkan ID atau Nomor Sertifikat..."
            className="flex-1 bg-transparent px-4 py-4.5 text-[15px] placeholder:text-muted-foreground/40 focus:outline-none"
            id="verify-input"
          />
          <button
            type="submit"
            disabled={!certId.trim() || isLoading}
            className="mr-2 flex h-10 items-center gap-2 rounded-xl bg-foreground px-5 text-sm font-medium text-white transition-all duration-200 hover:bg-foreground/90 disabled:opacity-30 disabled:cursor-not-allowed shrink-0"
          >
            {isLoading ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <>
                Verifikasi
                <ArrowRight className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-muted-foreground/60">
        Masukkan ID sertifikat yang tercetak pada dokumen atau scan kode QR
      </p>
    </motion.form>
  );
}

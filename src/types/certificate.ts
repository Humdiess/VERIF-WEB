export interface Certificate {
  id: string;
  certificate_number: string;
  cert_id: string;
  participant_name: string;
  role: string;
  event: string;
  status: string;
  sha256_hash: string;
  rsa_signature: string;
  qr_token: string;
  verification_url: string;
  pdf_url: string;
  pdf_filename: string;
  pdf_storage_path: string;
  created_at: string;
}

export interface CertificateStats {
  total: number;
  active: number;
  revoked: number;
  expired: number;
}

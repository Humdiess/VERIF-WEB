import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(dateString: string): string {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function truncateHash(hash: string, length: number = 16): string {
  if (!hash) return "—";
  if (hash.length <= length) return hash;
  return `${hash.slice(0, length)}...${hash.slice(-8)}`;
}

export function getStatusColor(status: string): string {
  switch (status?.toLowerCase()) {
    case "valid":
    case "active":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "revoked":
      return "bg-red-50 text-red-700 border-red-200";
    case "expired":
      return "bg-amber-50 text-amber-700 border-amber-200";
    default:
      return "bg-gray-50 text-gray-700 border-gray-200";
  }
}

import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import VerifyForm from "@/components/verify-form";
import { ShieldCheck, Fingerprint, Lock, Zap } from "lucide-react";

export default function HomePage() {
  const features = [
    {
      icon: <ShieldCheck className="h-5 w-5" />,
      title: "Tamper-Proof",
      description: "SHA-256 hashing ensures certificate integrity",
    },
    {
      icon: <Fingerprint className="h-5 w-5" />,
      title: "Digital Signature",
      description: "RSA signatures verify certificate authenticity",
    },
    {
      icon: <Lock className="h-5 w-5" />,
      title: "Secure Storage",
      description: "Certificates stored with enterprise-grade security",
    },
    {
      icon: <Zap className="h-5 w-5" />,
      title: "Instant Verification",
      description: "Real-time certificate validation in seconds",
    },
  ];

  return (
    <>
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden">
          {/* Subtle grid background */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />

          <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-24 sm:pt-32">
            <div className="mx-auto max-w-2xl text-center">
              {/* Badge */}
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-white px-4 py-1.5 text-xs font-medium text-muted-foreground shadow-sm">
                <div className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
                Sistem Verifikasi Sertifikat PENS
              </div>

              {/* Heading */}
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                Verifikasi{" "}
                <span className="relative">
                  Sertifikat PENS
                  <svg
                    className="absolute -bottom-1 left-0 w-full"
                    height="8"
                    viewBox="0 0 200 8"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M1 5.5C47.6667 2.16667 141 -2.4 199 5.5"
                      stroke="#3b82f6"
                      strokeWidth="2"
                      strokeLinecap="round"
                      opacity="0.4"
                    />
                  </svg>
                </span>
              </h1>

              <p className="mt-6 text-lg leading-relaxed text-muted-foreground sm:text-xl">
                Verifikasi keaslian sertifikat digital PENS secara instan.
                Diamankan dengan hashing kriptografi dan tanda tangan digital.
              </p>

              {/* Verification Form */}
              <div className="mt-10">
                <VerifyForm />
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="border-t border-border bg-muted/30 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-12 text-center">
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                Keamanan Tingkat Enterprise
              </h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Dibangun dengan protokol kriptografi standar industri
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <div
                  key={feature.title}
                  className="group rounded-2xl border border-border bg-white p-6 transition-all duration-200 hover:shadow-md hover:border-gray-300"
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-muted text-foreground transition-colors duration-200 group-hover:bg-foreground group-hover:text-white">
                    {feature.icon}
                  </div>
                  <h3 className="text-sm font-semibold text-foreground">
                    {feature.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

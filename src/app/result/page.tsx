import BirthCertificateDisplay from "@/components/birth-certificate-display";

export default function ResultPage() {
  return (
    <main className="min-h-screen bg-background py-12 px-4 md:px-6 flex justify-center">
      <div className="w-full max-w-4xl">
        <BirthCertificateDisplay />
      </div>
    </main>
  );
}

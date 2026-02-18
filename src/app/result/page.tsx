import BirthCertificateDisplay from "@/components/birth-certificate-display";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";

export default function ResultPage() {
  return (
    <main className="min-h-screen bg-background py-12 px-4 md:px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-100 rounded-full">
              <CheckCircle2 className="w-6 h-6 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold text-secondary">Submission Complete</h1>
          </div>
          <Button variant="outline" asChild className="border-secondary text-secondary hover:bg-secondary hover:text-white transition-colors">
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Form
            </Link>
          </Button>
        </div>

        <BirthCertificateDisplay />
        
        <footer className="text-center py-6 text-muted-foreground text-sm border-t border-primary/20">
          <p>© {new Date().getFullYear()} Birth Certificate MVP. This is an official record simulation.</p>
        </footer>
      </div>
    </main>
  );
}
import BirthCertificateForm from "@/components/birth-certificate-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background py-12 px-4 md:px-6">
      <div className="max-w-3xl mx-auto space-y-8">
        <header className="text-center space-y-2">
          <div className="inline-flex items-center justify-center p-3 bg-primary/20 rounded-full mb-4">
            <FileText className="w-8 h-8 text-secondary" />
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-secondary">Birth Certificate MVP</h1>
          <p className="text-muted-foreground text-lg max-w-lg mx-auto">
            Please fill in the official details required for the birth registration process.
          </p>
        </header>

        <Card className="shadow-xl border-none">
          <CardHeader className="bg-primary/10 rounded-t-lg border-b border-primary/20">
            <CardTitle className="text-xl text-secondary">Registration Form</CardTitle>
            <CardDescription>All fields are required for processing the certificate.</CardDescription>
          </CardHeader>
          <CardContent className="p-6 md:p-8">
            <BirthCertificateForm />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
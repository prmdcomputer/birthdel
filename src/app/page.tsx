import BirthCertificateForm from "@/components/birth-certificate-form";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background py-12 px-4 md:px-6">
      <div className="max-w-3xl mx-auto space-y-8">
     

        <Card className="shadow-xl border-none">
          
          <CardContent className="p-6 md:p-8">
            <BirthCertificateForm />
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
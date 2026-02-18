"use client";

import { useEffect, useState, useRef } from "react";
import { format } from "date-fns";
import { Loader2, Info, Download } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

interface BirthData {
  fullName: string;
  gender: string;
  dob: string | Date;
  placeOfBirth: string;
  dateOfRegistration: string | Date;
  registrationNo: string;
  motherName: string;
  fatherName: string;
  presentAddress: string;
  permanentAddress: string;
  dateOfIssue: string | Date;
}

export default function BirthCertificateDisplay() {
  const [data, setData] = useState<BirthData | null>(null);
  const [loading, setLoading] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const certificateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedData = localStorage.getItem("birthCertificateData");
    if (savedData) {
      setData(JSON.parse(savedData));
    }
    setLoading(false);
  }, []);

  const handleDownloadPDF = async () => {
    if (!certificateRef.current) return;
    
    setDownloading(true);
    try {
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2, // High resolution
        useCORS: true,
        logging: false,
        allowTaint: true,
      });
      
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });
      
      const imgProps = pdf.getImageProperties(imgData);
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
      
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`birth_certificate_${data?.fullName.replace(/\s+/g, '_')}.pdf`);
    } catch (error) {
      console.error("PDF generation failed:", error);
    } finally {
      setDownloading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen space-y-4 bg-slate-100">
        <Loader2 className="w-8 h-8 animate-spin text-[#2d4a8d]" />
        <p className="text-muted-foreground">Retrieving record...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-screen p-4 bg-slate-100">
        <div className="flex flex-col items-center justify-center p-12 text-center bg-white border-2 border-dashed rounded-lg shadow-sm">
          <Info className="w-12 h-12 text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold mb-2">No Record Found</h2>
          <p className="text-muted-foreground">Please return to the form and submit your details.</p>
        </div>
      </div>
    );
  }

  const qrData = `Name Of The Child - ${data.fullName.toUpperCase()}
Registration Number - ${data.registrationNo}
Registration Date - ${format(new Date(data.dateOfRegistration), "dd-MM-yyyy")}
DOB. - ${format(new Date(data.dob), "dd-MM-yyyy")}
Name of Father - ${data.fatherName.toUpperCase()}
Name Of Mother - ${data.motherName.toUpperCase()}

Verified URL- https://mcdonline.nic.in/rbdedmc/web/citizen/info?message==`;

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrData)}`;

  // Based on PSD coordinates 1190x1684
  // Mapping provided:
  // fullName: left: 590px, top: 645px -> 49.58%, 38.30%
  // ...and so on.
  
  return (
    <div className="min-h-screen bg-slate-200 flex flex-col items-center justify-center py-10 px-4 space-y-6">
      <div 
        ref={certificateRef}
        className="relative w-full max-w-[850px] aspect-[1/1.414] bg-white shadow-2xl overflow-hidden"
      >
        {/* Background Template */}
        <Image 
          src="/birth.jpg" 
          alt="Birth Certificate Template" 
          fill
          className="object-contain"
          priority
          unoptimized
        />

        {/* Overlay Data Fields */}
        <div 
          className="absolute inset-0 z-10 text-slate-900 uppercase pointer-events-none" 
          style={{ 
            fontFamily: "'Times New Roman', Times, serif" 
          }}
        >
          
          {/* Top Registration Number (MCDOLIR01220891729_0: 884px, 389px) - BOLD 1.2vw */}
          <div 
            className="absolute font-bold" 
            style={{ 
              left: '74.28%', 
              top: '23.10%',
              fontSize: '1.2vw'
            }}
          >
            {data.registrationNo}
          </div>

          {/* Full Name (FEMALE/Child placeholder: 590px, 645px) - Normal 1vw */}
          <div 
            className="absolute font-normal"
            style={{ 
              left: '49.58%', 
              top: '38.30%',
              fontSize: '1vw'
            }}
          >
            {data.fullName}
          </div>

          {/* Gender (layer_23022008 used as anchor: 590px, 686px - adjusted for label) - Normal 1vw */}
          <div 
            className="absolute font-normal"
            style={{ 
              left: '49.58%', 
              top: '40.73%',
              fontSize: '1vw'
            }}
          >
            {data.gender}
          </div>

          {/* Date of Birth (SOUTHDELHI label position anchor: 591px, 730px - adjusted) - Normal 1vw */}
          <div 
            className="absolute font-normal"
            style={{ 
              left: '49.66%', 
              top: '43.35%',
              fontSize: '1vw'
            }}
          >
            {format(new Date(data.dob), "dd-MM-yyyy")}
          </div>

          {/* Place of Birth (layer_15042009 anchor: 591px, 793px - adjusted) - Normal 1vw */}
          <div 
            className="absolute font-normal"
            style={{ 
              left: '49.66%', 
              top: '47.09%',
              fontSize: '1vw'
            }}
          >
            {data.placeOfBirth}
          </div>

          {/* Date of Registration (MCDOLIR01220891729 anchor: 590px, 860px - adjusted) - Normal 1vw */}
          <div 
            className="absolute font-normal"
            style={{ 
              left: '49.58%', 
              top: '51.07%',
              fontSize: '1vw'
            }}
          >
            {format(new Date(data.dateOfRegistration), "dd-MM-yyyy")}
          </div>

          {/* Registration Number (SUNITADEVI label position anchor: 591px, 905px - adjusted) - BOLD 1vw */}
          <div 
            className="absolute font-bold"
            style={{ 
              left: '49.66%', 
              top: '53.74%',
              fontSize: '1vw'
            }}
          >
            {data.registrationNo}
          </div>

          {/* Mother Name (DESHRAJ label anchor: 590px, 950px - adjusted) - Normal 1vw */}
          <div 
            className="absolute font-normal"
            style={{ 
              left: '49.58%', 
              top: '56.41%',
              fontSize: '1vw'
            }}
          >
            {data.motherName}
          </div>

          {/* Father Name (CHANDRAKHABUJURGBUJU anchor: 590px, 995px - adjusted) - Normal 1vw */}
          <div 
            className="absolute font-normal"
            style={{ 
              left: '49.58%', 
              top: '59.08%',
              fontSize: '1vw'
            }}
          >
            {data.fatherName}
          </div>

          {/* Present Address (CHANDRAKHABUJURGBUJU_0 anchor: 590px, 1086px - adjusted) - Normal 1vw */}
          <div 
            className="absolute font-normal leading-tight normal-case"
            style={{ 
              left: '49.58%', 
              top: '64.48%', 
              right: '5%',
              fontSize: '1vw'
            }}
          >
            {data.presentAddress}
          </div>

          {/* Permanent Address (layer_110226092014 anchor: 591px, 1154px - adjusted) - Normal 1vw */}
          <div 
            className="absolute font-normal leading-tight normal-case"
            style={{ 
              left: '49.66%', 
              top: '68.52%', 
              right: '5%',
              fontSize: '1vw'
            }}
          >
            {data.permanentAddress}
          </div>

          {/* Date of Issue (Bitmap_0 anchor: 517px, 1271px - adjusted below it) - Normal 1vw */}
          <div 
            className="absolute font-normal"
            style={{ 
              left: '49.66%', 
              top: '73.50%',
              fontSize: '1vw'
            }}
          >
            {format(new Date(data.dateOfIssue), "dd-MM-yyyy HH:mm:ss")}
          </div>

          {/* QR Code (Bitmap_0 coordinates: 517px, 1271px -> 43.44%, 75.47%) */}
          <div 
            className="absolute flex items-center justify-center bg-transparent" 
            style={{ 
              left: '43.44%', 
              top: '75.47%', 
              width: '14.37%', 
              height: '9.38%' 
            }}
          >
             <Image 
              src={qrImageUrl} 
              alt="Verification QR Code" 
              width={200} 
              height={200} 
              className="w-full h-full mix-blend-multiply grayscale"
              unoptimized
            />
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
        <Button 
          onClick={handleDownloadPDF} 
          disabled={downloading}
          size="lg"
          className="shadow-2xl bg-[#2d4a8d] hover:bg-[#1e3a6d] text-white px-8 py-6 rounded-full flex items-center gap-2 transform transition-all active:scale-95"
        >
          {downloading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Generating PDF...
            </>
          ) : (
            <>
              <Download className="w-5 h-5" />
              Download PDF
            </>
          )}
        </Button>
      </div>
    </div>
  );
}

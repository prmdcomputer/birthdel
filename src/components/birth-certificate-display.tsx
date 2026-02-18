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
  const certificateRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const savedData = localStorage.getItem("birthCertificateData");
    if (savedData) {
      setData(JSON.parse(savedData));
    }
    setLoading(false);
  }, []);

  const downloadPDF = async () => {
    if (!certificateRef.current) return;
    
    try {
      const canvas = await html2canvas(certificateRef.current, {
        scale: 2, // Increase scale for better PDF quality
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
      });
      
      const imgData = canvas.toDataURL("image/jpeg", 1.0);
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "px",
        format: [canvas.width, canvas.height]
      });
      
      pdf.addImage(imgData, "JPEG", 0, 0, canvas.width, canvas.height);
      pdf.save(`Birth_Certificate_${data?.fullName.replace(/\s+/g, '_') || 'Record'}.pdf`);
    } catch (error) {
      console.error("PDF generation failed:", error);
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

  return (
    <div className="min-h-screen bg-slate-200 flex flex-col items-center justify-center py-10 px-4 relative">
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
        />

        {/* Overlay Data Fields */}
        <div 
          className="absolute inset-0 z-10 text-slate-900 uppercase pointer-events-none" 
          style={{ 
            fontFamily: "'Times New Roman', Times, serif" 
          }}
        >
          
          {/* Registration Number (Top Right) - BOLD 1.2vw */}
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

          {/* Child Name (Estimated placement) - Normal 1vw */}
          <div 
            className="absolute font-normal"
            style={{ 
              left: '49.66%', 
              top: '35.33%',
              fontSize: '1vw'
            }}
          >
            {data.fullName}
          </div>

          {/* Gender - Normal 1vw */}
          <div 
            className="absolute font-normal"
            style={{ 
              left: '49.58%', 
              top: '38%',
              fontSize: '1vw'
            }}
          >
            {data.gender}
          </div>

          {/* Date of Birth - Normal 1vw */}
          <div 
            className="absolute font-normal"
            style={{ 
              left: '49.58%', 
              top: '40%',
              fontSize: '1vw'
            }}
          >
            {format(new Date(data.dob), "dd-MM-yyyy")}
          </div>

          {/* Place of Birth - Normal 1vw */}
          <div 
            className="absolute font-normal"
            style={{ 
              left: '49.66%', 
              top: '43%',
              fontSize: '1vw'
            }}
          >
            {data.placeOfBirth}
          </div>

          {/* Date of Registration - Normal 1vw */}
          <div 
            className="absolute font-normal"
            style={{ 
              left: '49.66%', 
              top: '47%',
              fontSize: '1vw'
            }}
          >
            {format(new Date(data.dateOfRegistration), "dd-MM-yyyy")}
          </div>

          {/* Registration Number (Middle) - BOLD 1vw */}
          <div 
            className="absolute font-bold"
            style={{ 
              left: '49.58%', 
              top: '50.58%',
              fontSize: '1vw'
            }}
          >
            {data.registrationNo}
          </div>

          {/* Mother Name - Normal 1vw */}
          <div 
            className="absolute font-normal"
            style={{ 
              left: '49.66%', 
              top: '53.44%',
              fontSize: '1vw'
            }}
          >
            {data.motherName}
          </div>

          {/* Father Name - Normal 1vw */}
          <div 
            className="absolute font-normal"
            style={{ 
              left: '49.58%', 
              top: '56%',
              fontSize: '1vw'
            }}
          >
            {data.fatherName}
          </div>

          {/* Present Address - Normal 1vw */}
          <div 
            className="absolute font-normal leading-tight normal-case"
            style={{ 
              left: '49.58%', 
              top: '58.88%', 
              right: '5%',
              fontSize: '1vw'
            }}
          >
            {data.presentAddress}
          </div>

          {/* Permanent Address - Normal 1vw */}
          <div 
            className="absolute font-normal leading-tight normal-case"
            style={{ 
              left: '49.58%', 
              top: '64%', 
              right: '5%',
              fontSize: '1vw'
            }}
          >
            {data.permanentAddress}
          </div>

          {/* Date of Issue - Normal 1vw */}
          <div 
            className="absolute font-normal"
            style={{ 
              left: '49.66%', 
              top: '68%',
              fontSize: '1vw'
            }}
          >
            {format(new Date(data.dateOfIssue), "dd-MM-yyyy HH:mm:ss")}
          </div>

          {/* QR Code Container */}
          <div className="absolute" style={{ left: '43.44%', top: '75.47%', width: '14.37%', height: '9.38%' }}>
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
      <div className="mt-8 flex gap-4 no-print">
        <Button 
          onClick={downloadPDF} 
          className="bg-secondary hover:bg-secondary/90 text-white font-bold px-8 py-6 rounded-full shadow-lg transition-all transform hover:scale-105 gap-2"
        >
          <Download className="w-5 h-5" /> Download PDF
        </Button>
      </div>
    </div>
  );
}

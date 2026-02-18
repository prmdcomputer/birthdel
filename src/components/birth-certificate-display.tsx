"use client";

import { useEffect, useState } from "react";
import { format } from "date-fns";
import { Loader2, Info } from "lucide-react";
import Image from "next/image";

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

  useEffect(() => {
    const savedData = localStorage.getItem("birthCertificateData");
    if (savedData) {
      setData(JSON.parse(savedData));
    }
    setLoading(false);
  }, []);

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

  // Exact QR data format as requested
  const qrData = `Name Of The Child - ${data.fullName.toUpperCase()}
Registration Number - ${data.registrationNo}
Registration Date - ${format(new Date(data.dateOfRegistration), "dd-MM-yyyy")}
DOB. - ${format(new Date(data.dob), "dd-MM-yyyy")}
Name of Father - ${data.fatherName.toUpperCase()}
Name Of Mother - ${data.motherName.toUpperCase()}

Verified URL- https://mcdonline.nic.in/rbdedmc/web/citizen/info?message==`;

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(qrData)}`;

  // Styling constants
  const normalStyle = { fontSize: '1vh', fontWeight: 'normal', fontFamily: "'Times New Roman', Times, serif" };
  const boldStyle = { fontSize: '1.2vh', fontWeight: 'bold', fontFamily: "'Times New Roman', Times, serif" };

  return (
    <div className="min-h-screen bg-slate-200 flex items-center justify-center py-10 px-4">
      <div className="relative w-full max-w-[850px] aspect-[1/1.414] bg-white shadow-2xl overflow-hidden">
        {/* Background Template */}
        <Image 
          src="/birth.jpg" 
          alt="Birth Certificate Template" 
          fill
          className="object-contain"
          priority
        />

        {/* Overlay Data Fields based on PSD mapping coordinates */}
        <div className="absolute inset-0 z-10 text-slate-900 uppercase pointer-events-none">
          
          {/* Registration Number (Top Right Area) - BOLD 1.2vh */}
          <div className="absolute left-[74.3%] top-[23.1%]" style={boldStyle}>
            {data.registrationNo}
          </div>

          {/* Child Name (Estimated center-aligned or left based on template) */}
          <div className="absolute left-[49.6%] top-[35.3%]" style={normalStyle}>
            {data.fullName}
          </div>

          {/* Gender */}
          <div className="absolute left-[49.6%] top-[38.3%]" style={normalStyle}>
            {data.gender}
          </div>

          {/* Date of Birth */}
          <div className="absolute left-[49.6%] top-[40.7%]" style={normalStyle}>
            {format(new Date(data.dob), "dd-MM-yyyy")}
          </div>

          {/* Place of Birth */}
          <div className="absolute left-[49.7%] top-[43.3%]" style={normalStyle}>
            {data.placeOfBirth}
          </div>

          {/* Date of Registration */}
          <div className="absolute left-[49.7%] top-[47.1%]" style={normalStyle}>
            {format(new Date(data.dateOfRegistration), "dd-MM-yyyy")}
          </div>

          {/* Registration Number (Middle) - BOLD 1.2vh */}
          <div className="absolute left-[49.6%] top-[51.1%]" style={boldStyle}>
            {data.registrationNo}
          </div>

          {/* Mother Name */}
          <div className="absolute left-[49.7%] top-[53.7%]" style={normalStyle}>
            {data.motherName}
          </div>

          {/* Father Name */}
          <div className="absolute left-[49.6%] top-[56.4%]" style={normalStyle}>
            {data.fatherName}
          </div>

          {/* Present Address */}
          <div className="absolute left-[49.6%] top-[59.1%] right-[5%] leading-tight normal-case" style={normalStyle}>
            {data.presentAddress}
          </div>

          {/* Permanent Address */}
          <div className="absolute left-[49.6%] top-[64.5%] right-[5%] leading-tight normal-case" style={normalStyle}>
            {data.permanentAddress}
          </div>

          {/* Date of Issue */}
          <div className="absolute left-[49.7%] top-[68.5%]" style={normalStyle}>
            {format(new Date(data.dateOfIssue), "dd-MM-yyyy HH:mm:ss")}
          </div>

          {/* QR Code Container */}
          <div className="absolute left-[43.4%] top-[75.5%]" style={{ width: '14.4%', height: '9.4%' }}>
             <Image 
              src={qrImageUrl} 
              alt="Verification QR Code" 
              width={250} 
              height={250} 
              className="w-full h-full mix-blend-multiply grayscale"
              unoptimized
            />
          </div>
        </div>
      </div>
    </div>
  );
}

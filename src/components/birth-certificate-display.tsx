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

  // Exact QR data format as requested by the user
  const qrData = `Name Of The Child - ${data.fullName.toUpperCase()}
Registration Number - ${data.registrationNo}
Registration Date - ${format(new Date(data.dateOfRegistration), "dd-MM-yyyy")}
DOB. - ${format(new Date(data.dob), "dd-MM-yyyy")}
Name of Father - ${data.fatherName.toUpperCase()}
Name Of Mother - ${data.motherName.toUpperCase()}

Verified URL- https://mcdonline.nic.in/rbdedmc/web/citizen/info?message==`;

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrData)}`;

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

        {/* Overlay Data Fields - Absolute Positioning based on a standard template layout */}
        {/* font-family explicitly set to Times New Roman */}
        <div 
          className="absolute inset-0 z-10 text-slate-900 font-bold uppercase pointer-events-none" 
          style={{ 
            fontSize: '1.2vw', 
            fontFamily: "'Times New Roman', Times, serif" 
          }}
        >
          
          {/* Registration Number (Top Right Area) */}
          <div className="absolute top-[17%] right-[8%]">
            {data.registrationNo}
          </div>

          {/* Child Name */}
          <div className="absolute top-[43.5%] left-[45%]">
            {data.fullName}
          </div>

          {/* Gender */}
          <div className="absolute top-[46.2%] left-[45%]">
            {data.gender}
          </div>

          {/* Date of Birth */}
          <div className="absolute top-[48.8%] left-[45%]">
            {format(new Date(data.dob), "dd-MM-yyyy")}
          </div>

          {/* Place of Birth */}
          <div className="absolute top-[51.5%] left-[45%]">
            {data.placeOfBirth}
          </div>

          {/* Date of Registration */}
          <div className="absolute top-[56.5%] left-[45%]">
            {format(new Date(data.dateOfRegistration), "dd-MM-yyyy")}
          </div>

          {/* Registration Number (Middle Field) */}
          <div className="absolute top-[59.2%] left-[45%]">
            {data.registrationNo}
          </div>

          {/* Mother Name */}
          <div className="absolute top-[61.8%] left-[45%]">
            {data.motherName}
          </div>

          {/* Father Name */}
          <div className="absolute top-[64.5%] left-[45%]">
            {data.fatherName}
          </div>

          {/* Present Address */}
          <div className="absolute top-[67.2%] left-[45%] right-[5%] leading-tight normal-case">
            {data.presentAddress}
          </div>

          {/* Permanent Address */}
          <div className="absolute top-[72.5%] left-[45%] right-[5%] leading-tight normal-case">
            {data.permanentAddress}
          </div>

          {/* Date of Issue */}
          <div className="absolute top-[77.8%] left-[45%]">
            {format(new Date(data.dateOfIssue), "dd-MM-yyyy HH:mm:ss")}
          </div>

          {/* QR Code Positioned at Bottom Center */}
          <div className="absolute bottom-[12%] left-1/2 -translate-x-1/2">
             <Image 
              src={qrImageUrl} 
              alt="Verification QR Code" 
              width={120} 
              height={120} 
              className="mix-blend-multiply grayscale"
              unoptimized
            />
          </div>
        </div>
      </div>
    </div>
  );
}

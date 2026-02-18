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

  // Coordinates based on PSD 1190x1684 converted to percentages
  // Example: Left 591 / 1190 = 49.66%, Top 905 / 1684 = 53.74%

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

        {/* Overlay Data Fields - Absolute Positioning based on PSD mapping */}
        <div 
          className="absolute inset-0 z-10 text-slate-900 uppercase pointer-events-none" 
          style={{ 
            fontFamily: "'Times New Roman', Times, serif" 
          }}
        >
          
          {/* Registration Number (Top Right Area) - BOLD 1.2vw */}
          <div 
            className="absolute font-bold" 
            style={{ 
              left: '74.3%', 
              top: '23.1%',
              fontSize: '1.2vw'
            }}
          >
            {data.registrationNo}
          </div>

          {/* Child Name (Estimated placement) - Normal 1vw */}
          <div 
            className="absolute font-normal"
            style={{ 
              left: '49.6%', 
              top: '35.3%',
              fontSize: '1vw'
            }}
          >
            {data.fullName}
          </div>

          {/* Gender - Normal 1vw */}
          <div 
            className="absolute font-normal"
            style={{ 
              left: '49.6%', 
              top: '38.3%',
              fontSize: '1vw'
            }}
          >
            {data.gender}
          </div>

          {/* Date of Birth - Normal 1vw */}
          <div 
            className="absolute font-normal"
            style={{ 
              left: '49.6%', 
              top: '40.7%',
              fontSize: '1vw'
            }}
          >
            {format(new Date(data.dob), "dd-MM-yyyy")}
          </div>

          {/* Place of Birth - Normal 1vw */}
          <div 
            className="absolute font-normal"
            style={{ 
              left: '49.7%', 
              top: '43.3%',
              fontSize: '1vw'
            }}
          >
            {data.placeOfBirth}
          </div>

          {/* Date of Registration - Normal 1vw */}
          <div 
            className="absolute font-normal"
            style={{ 
              left: '49.7%', 
              top: '47.1%',
              fontSize: '1vw'
            }}
          >
            {format(new Date(data.dateOfRegistration), "dd-MM-yyyy")}
          </div>

          {/* Registration Number (Middle) - BOLD 1.2vw */}
          <div 
            className="absolute font-bold"
            style={{ 
              left: '49.6%', 
              top: '51.1%',
              fontSize: '1.2vw'
            }}
          >
            {data.registrationNo}
          </div>

          {/* Mother Name - Normal 1vw */}
          <div 
            className="absolute font-normal"
            style={{ 
              left: '49.7%', 
              top: '53.7%',
              fontSize: '1vw'
            }}
          >
            {data.motherName}
          </div>

          {/* Father Name - Normal 1vw */}
          <div 
            className="absolute font-normal"
            style={{ 
              left: '49.6%', 
              top: '56.4%',
              fontSize: '1vw'
            }}
          >
            {data.fatherName}
          </div>

          {/* Present Address - Normal 1vw */}
          <div 
            className="absolute font-normal leading-tight normal-case"
            style={{ 
              left: '49.6%', 
              top: '59.1%', 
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
              left: '49.6%', 
              top: '64.5%', 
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
              left: '49.7%', 
              top: '68.5%',
              fontSize: '1vw'
            }}
          >
            {format(new Date(data.dateOfIssue), "dd-MM-yyyy HH:mm:ss")}
          </div>

          {/* QR Code Container - Precise PSD placement */}
          <div className="absolute" style={{ left: '43.4%', top: '75.5%', width: '14.4%', height: '9.4%' }}>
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
    </div>
  );
}

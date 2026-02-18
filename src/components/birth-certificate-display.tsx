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
      <div className="flex flex-col items-center justify-center min-h-screen space-y-4 bg-slate-50">
        <Loader2 className="w-8 h-8 animate-spin text-[#2d4a8d]" />
        <p className="text-muted-foreground">Retrieving record...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex items-center justify-center min-h-screen p-4 bg-slate-50">
        <div className="flex flex-col items-center justify-center p-12 text-center bg-white border-2 border-dashed rounded-lg shadow-sm">
          <Info className="w-12 h-12 text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold mb-2">No Record Found</h2>
          <p className="text-muted-foreground">Please return to the form and submit your details.</p>
        </div>
      </div>
    );
  }

  const DataRow = ({ labelHindi, labelEnglish, value }: { labelHindi: string; labelEnglish: string; value: string }) => (
    <div className="grid grid-cols-[1.5fr,1fr] py-0.5 items-start text-[13px]">
      <div className="flex items-center gap-1 font-bold text-slate-800">
        <span>{labelHindi}</span>
        <span>/</span>
        <span>{labelEnglish}</span>
      </div>
      <div className="text-left">
        <span className="font-medium text-slate-700 uppercase">{value}</span>
      </div>
    </div>
  );

  // Construct QR Data string as requested
  const qrData = `Name Of The Child - ${data.fullName.toUpperCase()}
Registration Number - ${data.registrationNo}
Registration Date - ${format(new Date(data.dateOfRegistration), "dd-MM-yyyy")}
DOB. - ${format(new Date(data.dob), "dd-MM-yyyy")}
Name of Father - ${data.fatherName.toUpperCase()}
Name Of Mother - ${data.motherName.toUpperCase()}

Verified URL- https://mcdonline.nic.in/rbdedmc/web/citizen/info?message==`;

  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrData)}`;

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-[850px] mx-auto bg-white p-6 shadow-[0_0_50px_rgba(0,0,0,0.1)] relative">
        {/* Main Blue Border */}
        <div className="border-[6px] border-[#2d4a8d] p-6 relative overflow-hidden min-h-[1100px] flex flex-col">
          
          {/* Watermark Background */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.06] pointer-events-none z-0">
             <Image 
              src="/delhilogo.png" 
              alt="Watermark" 
              width={500} 
              height={500} 
              className="grayscale"
             />
          </div>

          {/* Header Section */}
          <div className="relative z-10">
            <div className="flex justify-between items-center mb-4">
              {/* Left Logo */}
              <div className="w-[110px] flex justify-start">
                <Image src="/delhilogo.png" alt="Delhi Logo" width={90} height={90} priority />
              </div>
              
              {/* Center Header */}
              <div className="flex-1 text-center space-y-0.5">
                <div className="flex flex-col items-center mb-1">
                  <Image src="/logoindia.png" alt="Emblem of India" width={55} height={55} priority />
                  <div className="text-[11px] font-bold text-slate-700 mt-1">फॉर्म संख्या / Form No. 5</div>
                </div>
                <div className="text-[13px] font-bold text-slate-700 uppercase">राष्ट्रीय राजधानी क्षेत्र, दिल्ली सरकार</div>
                <div className="text-[14px] font-bold text-slate-800">Govt. of National Capital Territory of Delhi</div>
                <div className="text-[14px] font-bold text-slate-700">दिल्ली नगर निगम</div>
                <div className="text-[18px] font-bold text-[#2d4a8d]">MUNICIPAL CORPORATION OF DELHI</div>
                <div className="inline-block border-t-2 border-green-700 mt-1 pt-0.5">
                  <div className="text-[15px] font-bold text-green-700">जन्म प्रमाण पत्र / Birth Certificate</div>
                </div>
              </div>

              {/* Right Logo Section */}
              <div className="w-[130px] flex flex-col items-end">
                <div className="flex flex-col items-center gap-1">
                  <Image src="/logo.png" alt="Official Logo" width={90} height={90} priority />
                  <div className="text-[10px] font-bold text-slate-900 whitespace-nowrap">
                    Reg No: {data.registrationNo}
                  </div>
                </div>
              </div>
            </div>

            {/* Legal Text */}
            <div className="pt-2 space-y-3">
              <div className="text-[12px] font-bold text-slate-800 leading-tight">
                (Issued under section 17 of the Registration of Birth and Death Act, 1969 and 8/13 of Delhi Registration of Birth Rule,1999)
              </div>
              <div className="text-[12px] font-bold text-slate-800 leading-tight">
                This is to certify that the following information has been taken from the original record of BIRTH which is the register for Municipal Corporation of Delhi of N.C.T. Delhi
              </div>
            </div>

            {/* Main Content Grid */}
            <div className="py-6 space-y-1.5">
              <DataRow labelHindi="नाम" labelEnglish="Name" value={data.fullName} />
              <DataRow labelHindi="लिंग" labelEnglish="Gender" value={data.gender} />
              <DataRow labelHindi="जन्म की तिथि" labelEnglish="Date Of Birth" value={format(new Date(data.dob), "dd-MM-yyyy")} />
              <DataRow labelHindi="जन्म का स्थान" labelEnglish="Place Of Birth" value={data.placeOfBirth} />
              
              <div className="h-4" />

              <DataRow labelHindi="पंजीकरण की तिथि" labelEnglish="Date Of Registration" value={format(new Date(data.dateOfRegistration), "dd-MM-yyyy")} />
              <DataRow labelHindi="पंजीकरण संख्या" labelEnglish="Registration No" value={data.registrationNo} />
              <DataRow labelHindi="माता का नाम" labelEnglish="Name of Mother" value={data.motherName} />
              <DataRow labelHindi="पिता का नाम" labelEnglish="Name of Father" value={data.fatherName} />
              <DataRow 
                labelHindi="वर्तमान / जन्म के समय पता" 
                labelEnglish="Present / Address at the time of Birth" 
                value={data.presentAddress} 
              />
              <DataRow labelHindi="स्थाई पता" labelEnglish="Permanent Address" value={data.permanentAddress} />
              <DataRow labelHindi="जारी करने की तिथि" labelEnglish="Date of Issue" value={format(new Date(data.dateOfIssue), "dd-MM-yy HH:mm:ss")} />
            </div>
          </div>

          {/* Spacer to push footer down */}
          <div className="flex-grow" />

          {/* Footer Section */}
          <div className="relative z-10 pt-10 flex flex-col items-center gap-4">
             <div className="bg-transparent p-0">
                <Image 
                  src={qrImageUrl} 
                  alt="Verification QR Code" 
                  width={140} 
                  height={140} 
                  className="grayscale"
                  unoptimized
                />
             </div>
             
             <div className="text-center">
                <div className="text-[11px] font-bold text-slate-800">प्रत्येक जन्म एवं मृत्यु का पंजीकरण सुनिश्चित करें</div>
                <div className="text-[11px] font-bold text-slate-800">ENSURE REGISTRATION OF EVERY BIRTH & DEATH</div>
             </div>

             <div className="text-[11px] text-center font-bold text-slate-700 leading-snug px-4">
               Note: This certificate is system generated and does not require any seal/signature in original. The authenticity of this certificate can be verified at mcdonline.nic.in
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}

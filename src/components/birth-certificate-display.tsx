"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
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
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <Loader2 className="w-8 h-8 animate-spin text-secondary" />
        <p className="text-muted-foreground">Retrieving record...</p>
      </div>
    );
  }

  if (!data) {
    return (
      <Card className="border-dashed border-2">
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <Info className="w-12 h-12 text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold mb-2">No Record Found</h2>
          <p className="text-muted-foreground">Please return to the form and submit your details.</p>
        </CardContent>
      </Card>
    );
  }

  const DataRow = ({ labelHindi, labelEnglish, value }: { labelHindi: string; labelEnglish: string; value: string }) => (
    <div className="grid grid-cols-[1.5fr,1fr] py-1 text-sm items-start">
      <div className="flex flex-col">
        <span className="font-medium text-[#2d4a8d]">{labelHindi} / {labelEnglish}</span>
      </div>
      <div className="text-right sm:text-left">
        <span className="font-bold text-slate-800 uppercase">{value}</span>
      </div>
    </div>
  );

  return (
    <div className="max-w-[800px] mx-auto">
      <Card className="relative overflow-hidden border-[8px] border-[#2d4a8d] shadow-2xl bg-white p-0 rounded-none font-serif">
        {/* Header Section */}
        <div className="p-4 sm:p-8 space-y-4">
          <div className="flex justify-between items-start">
            <div className="w-16 h-16 relative">
               <Image 
                src="https://picsum.photos/seed/101/200/200" 
                alt="Logo Left" 
                width={64} 
                height={64} 
                className="rounded-full grayscale"
                data-ai-hint="emblem logo"
               />
            </div>
            <div className="text-center flex-1 px-4">
               <div className="text-xs font-bold text-[#2d4a8d] mb-1">
                 फॉर्म संख्या / Form No. 5
               </div>
               <div className="text-sm font-bold text-slate-700">राष्ट्रीय राजधानी क्षेत्र, दिल्ली सरकार</div>
               <div className="text-base font-bold text-slate-800">Govt. of National Capital Territory of Delhi</div>
               <div className="text-sm font-bold text-slate-700">दिल्ली नगर निगम</div>
               <div className="text-lg font-bold text-[#2d4a8d]">MUNICIPAL CORPORATION OF DELHI</div>
               <div className="text-md font-bold text-green-700 mt-1">जन्म प्रमाण पत्र / Birth Certificate</div>
            </div>
            <div className="flex flex-col items-end gap-2">
              <div className="w-16 h-16 relative">
                 <Image 
                  src="https://picsum.photos/seed/102/200/200" 
                  alt="Logo Right" 
                  width={64} 
                  height={64} 
                  className="grayscale opacity-80"
                  data-ai-hint="official seal"
                 />
              </div>
              <div className="text-[10px] font-bold text-slate-900 mt-2">
                {data.registrationNo}
              </div>
            </div>
          </div>

          <div className="text-[10px] leading-tight text-slate-800 font-bold border-y border-slate-200 py-2">
            (Issued under section 17 of the Registration of Birth and Death Act, 1969 and 8/13 of Delhi Registration of Birth Rule,1999)
          </div>

          <div className="text-[11px] leading-normal text-slate-800 font-bold">
            This is to certify that the following information has been taken from the original record of BIRTH which is the register for Municipal Corporation of Delhi of N.C.T. Delhi
          </div>

          {/* Main Content with Watermark Placeholder */}
          <div className="relative py-4 space-y-1">
            {/* Watermark Background */}
            <div className="absolute inset-0 flex items-center justify-center opacity-[0.05] pointer-events-none">
               <Image 
                src="https://picsum.photos/seed/103/600/600" 
                alt="Watermark" 
                width={400} 
                height={400} 
                className="grayscale"
                data-ai-hint="seal watermark"
               />
            </div>

            <DataRow labelHindi="नाम" labelEnglish="Name" value={data.fullName} />
            <DataRow labelHindi="लिंग" labelEnglish="Gender" value={data.gender} />
            <DataRow labelHindi="जन्म की तिथि" labelEnglish="Date Of Birth" value={format(new Date(data.dob), "dd-MM-yyyy")} />
            <DataRow labelHindi="जन्म का स्थान" labelEnglish="Place Of Birth" value={data.placeOfBirth} />
            
            <div className="my-4" />

            <DataRow labelHindi="पंजीकरण की तिथि" labelEnglish="Date Of Registration" value={format(new Date(data.dateOfRegistration), "dd-MM-yyyy")} />
            <DataRow labelHindi="पंजीकरण संख्या" labelEnglish="Registration No" value={data.registrationNo} />
            <DataRow labelHindi="माता का नाम" labelEnglish="Name of Mother" value={data.motherName} />
            <DataRow labelHindi="पिता का नाम" labelEnglish="Name of Father" value={data.fatherName} />
            <DataRow 
              labelHindi="वर्तमान / जन्म के समय पता" 
              labelEnglish="Present / Address at the time of Birth)" 
              value={data.presentAddress} 
            />
            <DataRow labelHindi="स्थाई पता" labelEnglish="Permanent Address" value={data.permanentAddress} />
            <DataRow labelHindi="जारी करने की तिथि" labelEnglish="Date of Issue" value={format(new Date(data.dateOfIssue), "dd-MM-yy HH:mm:ss")} />
          </div>

          {/* Footer Section */}
          <div className="pt-8 flex flex-col items-center gap-4">
             <div className="w-24 h-24 bg-slate-100 p-1 border border-slate-300">
                {/* QR Code Placeholder */}
                <Image 
                  src="https://picsum.photos/seed/qr/200/200" 
                  alt="QR Code" 
                  width={96} 
                  height={96} 
                  className="grayscale"
                  data-ai-hint="qr code"
                />
             </div>
             
             <div className="text-center space-y-1">
                <div className="text-[10px] font-bold">प्रत्येक जन्म एवं मृत्यु का पंजीकरण सुनिश्चित करें</div>
                <div className="text-[10px] font-bold text-[#2d4a8d]">ENSURE REGISTRATION OF EVERY BIRTH & DEATH</div>
             </div>

             <div className="text-[9px] text-center font-bold text-slate-800 mt-4 leading-snug">
               Note: This certificate is system generated and does not require any seal/signature in original. The authenticity of this certificate can be verified at mcdonline.nic.in
             </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

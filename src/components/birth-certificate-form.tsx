"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useRouter } from "next/navigation";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Send } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { useEffect } from "react";

const formSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  gender: z.string().min(1, "Please select a gender"),
  dob: z.string().min(1, "Date of birth is required"),
  placeOfBirth: z.string().min(1, "Please select place of birth"),
  dateOfRegistration: z.string().min(1, "Date of registration is required"),
  registrationNo: z.string().min(1, "Registration number is required"),
  motherName: z.string().min(2, "Mother's name is required"),
  fatherName: z.string().min(2, "Father's name is required"),
  presentAddress: z.string().min(5, "Present address is required"),
  permanentAddress: z.string().min(5, "Permanent address is required"),
  dateOfIssue: z.string().min(1, "Date and time of issue is required"),
});

export default function BirthCertificateForm() {
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      gender: "",
      dob: "",
      placeOfBirth: "",
      dateOfRegistration: "",
      registrationNo: "",
      motherName: "",
      fatherName: "",
      presentAddress: "",
      permanentAddress: "",
      dateOfIssue: "",
    },
  });

  useEffect(() => {
    // Generate a random registration number matching the pattern: MCDOLIR-01XX-08XXXXX
    const random2 = Math.floor(10 + Math.random() * 90);
    const random5 = Math.floor(10000 + Math.random() * 90000);
    const regNo = `MCDOLIR-01${random2}-08${random5}`;
    
    // Set the generated value
    form.setValue("registrationNo", regNo);
    
    // Also pre-fill the date of issue with the current local time for convenience
    const now = new Date();
    const offset = now.getTimezoneOffset() * 60000;
    const localISOTime = new Date(now.getTime() - offset).toISOString().slice(0, 19);
    form.setValue("dateOfIssue", localISOTime);
  }, [form]);

  function onSubmit(values: z.infer<typeof formSchema>) {
    localStorage.setItem("birthCertificateData", JSON.stringify(values));
    router.push("/result");
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="fullName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Full Name of Child</FormLabel>
                <FormControl>
                  <Input placeholder="Enter full name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="gender"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Gender</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="male">Male</SelectItem>
                    <SelectItem value="female">Female</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="dob"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Date of Birth</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="placeOfBirth"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Place of Birth</FormLabel>
                <Select onValueChange={field.onChange} defaultValue={field.value}>
                  <FormControl>
                    <SelectTrigger>
                      <SelectValue placeholder="Select region" />
                    </SelectTrigger>
                  </FormControl>
                  <SelectContent>
                    <SelectItem value="SOUTH DELHI">SOUTH DELHI</SelectItem>
                    <SelectItem value="NORTH DELHI">NORTH DELHI</SelectItem>
                    <SelectItem value="WEST DELHI">WEST DELHI</SelectItem>
                    <SelectItem value="EAST DELHI">EAST DELHI</SelectItem>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="dateOfRegistration"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Date of Registration</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="registrationNo"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Registration No.</FormLabel>
                <FormControl>
                  <Input placeholder="MCDOLIR-01XX-08XXXXX" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="motherName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name of Mother</FormLabel>
                <FormControl>
                  <Input placeholder="Enter mother's full name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="fatherName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name of Father</FormLabel>
                <FormControl>
                  <Input placeholder="Enter father's full name" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <FormField
          control={form.control}
          name="presentAddress"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Present Address (At the time of birth)</FormLabel>
              <FormControl>
                <Textarea placeholder="Enter full present address" className="min-h-[100px]" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="permanentAddress"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Permanent Address</FormLabel>
              <FormControl>
                <Textarea placeholder="Enter full permanent address" className="min-h-[100px]" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="dateOfIssue"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Date & Time of Issue</FormLabel>
                <FormControl>
                  <Input type="datetime-local" step="1" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>

        <Button type="submit" size="lg" className="w-full bg-secondary hover:bg-secondary/90 text-white font-semibold py-6 transition-all transform hover:scale-[1.01]">
          Submit Registration <Send className="ml-2 w-4 h-4" />
        </Button>
      </form>
    </Form>
  );
}
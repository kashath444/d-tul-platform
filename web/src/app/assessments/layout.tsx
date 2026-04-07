import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compliance Diagnostics | D-TUL Assessment Engine",
  description: "Identify regulatory friction within your technical stack using our clinical diagnostic modules.",
};

export default function AssessmentsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

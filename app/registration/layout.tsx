import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Registration",
};

export default async function RegistrationLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div suppressHydrationWarning={true}>
        {children}
    </div>
  );
}
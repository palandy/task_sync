import type { Metadata } from "next";
import "./globals.css";
import { lexend_Deca } from './_ui/fonts';

export const metadata: Metadata = {
  title: "Task Sync",
  description: "This productive tool is designed to help you better manage your task project-wise conveniently!",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body
        className={`${lexend_Deca.className} antialiased flex flex-col justify-center items-center text-center`}
      >
        {children}
        <div id="modal-root" />
      </body>
    </html>
  );
}
import AdminSidebar from "@/components/shared/AdminSidebar";
import AdminLayoutClient from "@/components/admin/AdminLayoutClient";
import { Inter, Outfit } from "next/font/google";
import "../globals.css";
import { cn } from "@/lib/utils";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });
const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Admin Panel | Utility Hub",
  description: "Management dashboard for Utility Hub",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={cn("font-sans", outfit.variable)}>
      <body className={cn(inter.className, "antialiased")}>
        <AdminLayoutClient>
          {children}
        </AdminLayoutClient>
      </body>
    </html>
  );
}

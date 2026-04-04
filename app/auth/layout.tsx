import { buttonVariants } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="absolute top-4 left-5">
        <Link href={"/"} className={buttonVariants({ variant: "outline" })}>
          <ArrowLeft className="size-4" />
          Go Back Sayang
        </Link>
      </div>
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}

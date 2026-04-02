import Link from "next/link";
import { buttonVariants } from "../ui/button";
import { ThemeToggle } from "../ui/theme-toggle";

export function Navbar() {
  return (
    <nav className="w full py-5 items-center justify-between flex">
      <div className="items-center gap-8 flex">
        <Link href="/">
          <h1 className="text-3xl font-bold">
            Next<span className="text-blue-500">XD</span>
          </h1>
        </Link>

        <div className="items-center flex gap-2">
          <Link className={buttonVariants({ variant: "link" })} href={"/"}>
            Home
          </Link>
          <Link className={buttonVariants({ variant: "link" })} href={"/blog"}>
            Blog
          </Link>
          <Link
            className={buttonVariants({ variant: "link" })}
            href={"/create"}
          >
            Create
          </Link>
        </div>
      </div>

      <div className="flex item-center gap-2">
        <Link className={buttonVariants()} href={"/auth/login"}>
          Login
        </Link>
        <Link
          className={buttonVariants({ variant: "secondary" })}
          href={"/auth/register"}
        >
          Register
        </Link>
        <ThemeToggle />
      </div>
    </nav>
  );
}

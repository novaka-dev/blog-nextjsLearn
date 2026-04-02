import Link from "next/link";

export function Navbar() {
  return (
    <nav className="w full py-5 items-center justify-between">
      <div className="items-center gap-8 flex">
        <Link href="/">
          <h1 className="text-3xl font-bold">
            Next<span className="text-blue-500">XD</span>
          </h1>
        </Link>

        <div className="items-center flex gap-2">
          <Link href={"/"}>Home</Link>
          <Link href={"/blog"}>Blog</Link>
          <Link href={"/create"}>Create</Link>
        </div>
      </div>
    </nav>
  );
}

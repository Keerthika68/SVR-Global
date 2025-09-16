import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-lightgray flex items-center justify-center min-h-screen">
      <div className="text-center p-4 max-w-full">
        {/* Large 404 text */}
        <h1 className="text-[10rem] font-bold text-greeny leading-none">404</h1>

        {/* Optional message */}
        <p className="text-xl text-gray-500 mt-4">
          Oops! The page you're looking for doesn't exist.
        </p>
        <Link href={"/"}>
          <button className="bg-greeny rounded-md p-2 mt-6">Go Home</button>
        </Link>
      </div>
    </div>
  );
}

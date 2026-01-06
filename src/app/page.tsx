
import Link from "next/link";

export default function HomePage() {
  return (
    <div className=" min-h-screen items-center justify-center bg-gray-50">
      <h1 className="text-5xl font-bold text-green-600 block">
         admin panel Page
      </h1>
      <div>
<h1>
        <Link href="/login"> Login
      </Link>
        </h1> 
        <h2>
          <Link href="/register">Register</Link>
        </h2>
      </div>
      
    </div>
  );
}

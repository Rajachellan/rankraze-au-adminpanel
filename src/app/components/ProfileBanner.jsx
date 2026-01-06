import Image from "next/image";
import profile from "../../assets/profile_pic.png"
import Banner from "../../assets/banner.jpg"
import banner from "../../assets/bannerr.jpg"
export default function ProfileBanner() {
  return (
    <>
    <div className="relative w-full h-[260px]">
      <Image
        src={banner}
        alt="Banner Background"
        fill
        priority
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="relative z-10 flex items-center h-full px-8 md:px-16 gap-6">
        <div className="w-36 h-36 rounded-full border-4 border-white overflow-hidden">
          <Image
            src={profile}
            alt="Srividhya"
            width={144}
            height={144}
            className="object-cover"
          />
        </div>
      </div>
      <h2 className="p-3 font-bold text-blue-950 text-2xl ">UserName</h2>
      <p className="px-3 ">Admin</p>
      <h2 className="p-3 font-bold text-blue-950 text-2xl ">Email</h2>
      <p className="px-3">admin@gmail.com</p>
      <h2 className="p-3 font-bold text-blue-950 text-2xl ">Role</h2>
      <p className="px-3">Super Admin</p>
    </div>
    </>
  );
}

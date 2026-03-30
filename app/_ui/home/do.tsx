"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from 'next/navigation';

export default function Do({
  component,
  classNames,
  urlPath,
  imagePath,
}: {
  component: string;
  classNames: string;
  urlPath: string;
  imagePath: string;
}) {
  const router = useRouter();
  return (
    <div
      className={
        classNames +
        " fixed bottom-[35px] w-[375px] min-[1920px]:hidden flex justify-center"
      }
    >
      {component === "Link" && (
        <Link
          href={urlPath}
          className="w-[44px] h-[44px] bg-[#5F33E1] rounded-full hover:drop-shadow-[2px_10px_18px_rgba(95,51,225,0.49)] flex justify-center items-center"
        >
          <Image
            src={imagePath}
            width={28}
            height={28}
            alt="Add"
            className="w-auto"
          />
        </Link>
      )}
      {component === "button" && (
        <button
          onClick={()=>{router.back()}}
          className="w-[44px] h-[44px] bg-[#5F33E1] opacity-100 rounded-full hover:drop-shadow-[2px_10px_18px_rgba(95,51,225,0.49)] flex justify-center items-center"
        >
          <Image
            src={imagePath}
            width={28}
            height={28}
            alt="Cancel"
            className="w-auto"
          />
        </button>
      )}
    </div>
  );
}

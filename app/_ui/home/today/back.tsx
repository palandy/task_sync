'use client'
import { useRouter } from "next/navigation";
import Image from 'next/image';

export default function Back() {
    const router = useRouter()        
    function backClick() {
        router.back()
    }
    return (
        <div className='absolute top-[28px] left-[22px] min-[1920px]:top-[50px] min-[1920px]:left-[50px] w-[24px] h-[24px] z-10'
            onClick={backClick}
        >
            <Image
                src={'/img/ArrowLeft.png'}
                width={24}
                height={24}
                alt='Back'
            />
        </div>
    )
}
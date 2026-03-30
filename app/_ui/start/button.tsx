'use client'

export default function MyButton({ pending, text }: { pending: boolean, text: string }) {
    return (
        <button
            disabled={pending}
            type="submit"
            className={`flex justify-center items-center block hover:cursor-pointer w-[331px] h-[52px] mx-auto bg-[url(/img/Rectangle1.svg)]`}
        >
            <div className="font-[600] text-[19px] leading-[24px] text-[#FFFFFF]">
                {text}
            </div>
            <div className="absolute ml-[261px] bg-[url(/img/ArrowLeft.png)] h-[24px] w-[24px]"></div>
        </button>
    )
}


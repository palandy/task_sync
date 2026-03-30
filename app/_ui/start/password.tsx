export default function Password() {
    return (
        <input
            id="password"
            type="password"
            name="password"
            placeholder="Password"
            required
            minLength={8}
            className="border-[1px] border-solid rounded-[15px] border-[#5F33E1] pl-[24px] mt-[10px] mb-[15px] min-[1920px]:mt-[13px] w-[331px] h-[30px] mx-auto font-[400] text-[14px] text-[#6E6A7C] leading-[18px]"
        />
    )
}
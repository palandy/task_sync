import BackgroundImage from "./_ui/backgroundImage";
import MyButton from "./_ui/start/button";

export default function Start() {
    return (
        <main className="w-[375px] h-[812px] min-[1920px]:w-[1923px] flex flex-col items-center">
            <BackgroundImage />
            <form
                action={"/login"}
                className="absolute mt-[556px] min-[1920px]:mt-[564px] flex flex-col justify-center items-center text-center">
                <h1 className="font-[600] text-[24px] text-[#24252C]">
                    Task Sync
                </h1>
                <p className="mt-[7px] mb-[40px] min-[1920px]:mt-[11px] w-[266px] font-[400] text-[14px] text-[#6E6A7C] leading-[18px]">
                    This productive tool is designed to help you better manage your task project-wise conveniently!
                </p>
                <MyButton
                    pending={false}
                    text="Let’s Start"
                />
            </form>
        </main>
    );
}

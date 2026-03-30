"use client";
import { useActionState } from "react";
import { signUp } from "../../_actions/sign-up";
import Errors from "./errors";
import Email from "./email";
import Password from "./password";
import MyButton from "./button";
import Link from "next/link";

export default function RegistrationForm() {
  const [state, action, pending] = useActionState(signUp, undefined);
  return (
    <form
      action={action}
      className="absolute mt-[556px] min-[1920px]:mt-[564px] flex flex-col justify-center items-center"
    >
      <Errors className="absolute mt-[-400px] text-left font-[200] text-red-500" formState={state} />
      <h1 className="font-[600] text-[24px] text-[#24252C] text-center">
        Registration
      </h1>
      <Email />
      <Password />
      <MyButton pending={pending} text="Enter" />
      <Link href={"/login"} className="mt-[28px] text-[#5F33E1] font-[400]">
        Login
      </Link>
    </form>
  );
}

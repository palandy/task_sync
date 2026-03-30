"use client";
import { useActionState } from "react";
import { signIn } from "../../_actions/sign-in";
import Link from "next/link";
import Email from "./email";
import Password from "./password";
import Errors from "./errors";
import MyButton from "./button";

export default function LoginForm() {
  const [state, action, pending] = useActionState(signIn, undefined);
  return (
    <form
      action={action}
      className="absolute mt-[556px] min-[1920px]:mt-[564px] flex flex-col justify-center items-center"
    >
      <Errors className="absolute mt-[-400px] text-left font-[200] text-red-500" formState={state} />
      <h1 className="font-[600] text-[24px] text-[#24252C] text-center">
        Login
      </h1>
      <Email />
      <Password />
      <MyButton pending={pending} text="Enter" />
      <Link
        href={"/registration"}
        className="mt-[28px] text-[#5F33E1] font-[400]"
      >
        Registration
      </Link>
    </form>
  );
}

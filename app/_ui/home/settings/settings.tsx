'use client'
import { useActionState } from "react";
import { typePomodoro, typeUser } from "../../../_lib/definitions";
import Errors from "../../../_ui/start/errors";
import { setSettings } from "../../../_actions/settings";

export default function SettingsForm({user, pomodoro}: {user: typeUser, pomodoro: typePomodoro}) {
  const [state, action, pending] = useActionState(setSettings, undefined)
  return (
    <form action={action} className="p-[25px] w-[100%]">
      <h1 className="h-[24px] w-[100%] font-[600] text-[19px] leading-[24px] text-[#000000] text-left">Profile</h1>
      <div className="pt-[17px] flex flex-row flex-wrap gap-x-[16px] gap-y-[11px] font-[400] text-[12px] leading-[15px]">
        <input type="hidden" name="id" value={user.id}></input>
        <input
          className="px-[13px] box-border w-[154px] h-[30px] border border-solid bg-[#FFFFFF] border-[#5F33E1] shadow-[0px_10px_32px_rgba(0, 0, 0, 0.04)] rounded-[15px]"
          type="text" placeholder={user.email} name="email" />
        <input
          className="px-[13px] box-border w-[154px] h-[30px] border border-solid bg-[#FFFFFF] border-[#5F33E1] shadow-[0px_10px_32px_rgba(0, 0, 0, 0.04)] rounded-[15px]"
          type="password" placeholder="Password" name="password" />
        <input
          className="px-[13px] box-border w-[154px] h-[30px] border border-solid bg-[#FFFFFF] border-[#5F33E1] shadow-[0px_10px_32px_rgba(0, 0, 0, 0.04)] rounded-[15px]"
          type="text" placeholder={user.name || 'Name'} name="name"
        />
      </div>
      <h1 className="mt-[25px] h-[24px] w-[100%] font-[600] text-[19px] leading-[24px] text-[#000000] text-left">Pomodoro</h1>
      <div className="pt-[17px] flex flex-row flex-wrap gap-x-[16px] gap-y-[11px] font-[400] text-[12px] leading-[15px]">
        <input
          className="px-[13px] box-border w-[154px] h-[30px] border border-solid bg-[#FFFFFF] border-[#5F33E1] shadow-[0px_10px_32px_rgba(0, 0, 0, 0.04)] rounded-[15px]"
          type="text" placeholder={'' + pomodoro.workInterval || "Work Interval"} name="workInterval" />
        <input
          className="px-[13px] box-border w-[154px] h-[30px] border border-solid bg-[#FFFFFF] border-[#5F33E1] shadow-[0px_10px_32px_rgba(0, 0, 0, 0.04)] rounded-[15px]"
          type="text" placeholder={"" + pomodoro.countInterval || "Interval Count"} name="countInterval" />
        <input
          className="px-[13px] box-border w-[154px] h-[30px] border border-solid bg-[#FFFFFF] border-[#5F33E1] shadow-[0px_10px_32px_rgba(0, 0, 0, 0.04)] rounded-[15px]"
          type="text" placeholder={"" + pomodoro.breakInterval || "Break Interval"} name="breakInterval" />
      </div>
      <Errors className="mt-[25px] text-left font-[200] text-red-500" formState={state} />
      <div className="fixed bottom-[35px] w-[325px] h-[44px] flex justify-center pointer z-100">
        <button 
          disabled={pending}
          type="submit"
          className="h-[44px] w-[44px]"
        ></button>
      </div>
    </form>
  )
}
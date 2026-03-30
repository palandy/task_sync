
import { typeUser } from "../../_lib/definitions";
import { getAuth } from "../../_auth/cookie";
import Image from "next/image";

export default function Profile({user}:{user: typeUser}) {
  let src = "1";
  if (user?.avatar) {
    src = user.avatar;
    fetch(`/img/avatars/${src}.png`).then((r) => {
      if (!(r.status === 200)) {
        src = "1";
      }
    });
  }
  return (
    <div className="mt-[28px] h-[46px] w-[100%] flex flex-row text-left">
      <Image
        src={`/img/avatars/${src}.png`}
        width={46}
        height={46}
        alt="Avatar"
        className="w-[46px] h-auto"
      />
      <div className="pl-[16px] flex flex-col">
        <p className="font-[400] text-[14px] leading-[18px] text-[#24252C]">
          Hello!
        </p>
        <p className="mt-[4px] font-[600] text-[19px] leading-[24px] text-[#24252C]">
          {user?.name || 'Livia Vaccaro'}
        </p>
      </div>
    </div>
  );
}

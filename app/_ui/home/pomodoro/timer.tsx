"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

function getTime(seconds: number) {
  let min = String(Math.floor(seconds / 60));
  if (min.length == 1) {
    min = "0" + min;
  }
  let sec = String(Math.floor(seconds % 60));
  if (sec.length == 1) {
    sec = "0" + sec;
  }
  return { minutes: min, seconds: sec };
}

export default function Timer({
  time,
  active,
}: {
  time: number;
  active: boolean;
}) {
  const [seconds, setSeconds] = useState(time);
  const [activeTimer, setActiveTimer] = useState(active);
  const [title, setTitle] = useState("Start");
  const [animate, setAnimate] = useState("");
  const [progress, setProgress] = useState(0);
  let times = getTime(seconds);

  function runTimer() {
    if (activeTimer) {
      setTitle("Continue");
      setAnimate("");
    } else {
      setTitle("Stop");
      setAnimate("animate-spin");
    }
    setActiveTimer(!activeTimer);
  }

  function reRunTimer() {
    setSeconds(time);
  }

  useEffect(() => {
    const timer = setInterval(() => {
      times = getTime(seconds);
      if (activeTimer && seconds > 0) {
        setSeconds(seconds - 1);
        setProgress(Math.floor((time - seconds) * 190 / time));
      }
    }, 1000);
    return () => clearInterval(timer);
  }, [seconds, activeTimer]);

  return (
    <>
      <section className="mt-[232px] h-[205px] w-[375px] flex justify-center items-center text-center">
        <Image
          src={"/img/pomodoro/Background.png"}
          width={205}
          height={205}
          alt="Timer"
          className={animate}
        />
        <Image
          src={"/img/pomodoro/Front.png"}
          width={205}
          height={205}
          alt="Timer"
          className={"absolute " + animate}
        />
        <div className="absolute w-[115px] font-[900] text-[40px] leading-[55px] text-[#24252C] text-justify">
          {times.minutes}:{times.seconds}
        </div>
        <div className="fixed bottom-[35px] w-[375px] h-[44px] flex justify-center pointer z-100">
          <button
            title={title}
            className="h-[44px] w-[44px]"
            onClick={runTimer}
          ></button>
        </div>
      </section>
      <section className="mt-[30px] h-[24px] w-[190px] bg-[#FFE4F2] rounded-[5px] ">
        <div 
          className="h-[100%] bg-[#F478B8] rounded-[5px]"
          style={{width: progress + 'px'}}
        ></div>
      </section>
      <section className="mt-[22px] h-[24px]">
        <Image
          src={"/img/pomodoro/Group.png"}
          width={22}
          height={24}
          alt="Again"
          onClick={reRunTimer}
        />
      </section>
    </>
  );
}

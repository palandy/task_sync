'use client'
import { useRouter } from 'next/navigation'
import { useState, useActionState, useEffect } from 'react'
import Image from "next/image";
import taskAdd from '../../_actions/task-add';

export default function NewTask() {
  const router = useRouter()
  const [isActiveHigh, setIsActiveHigh] = useState(false);
  const [isActiveMedium, setIsActiveMedium] = useState(false);
  const [isActiveLow, setIsActiveLow] = useState(false);
  const clickHigh = () => {
    setIsActiveHigh(true);
    setIsActiveMedium(false);
    setIsActiveLow(false);
  }
  const clickMedium = () => {
    setIsActiveHigh(false);
    setIsActiveMedium(true);
    setIsActiveLow(false);
  }
  const clickLow = () => {
    setIsActiveHigh(false);
    setIsActiveMedium(false);
    setIsActiveLow(true);
  }
  const [state, action, pending] = useActionState(taskAdd, undefined);
  function priority():string {
    if (isActiveHigh) {
      return 'High'
    } else if (isActiveMedium) {
      return 'Medium'
    } else if (isActiveLow) {
      return 'Low'
    } else {
      return ''
    }
  }
  useEffect(()=>{
    if (state?.message === 'Success') {       
      router.back()
    }  
  })
  
  return (
    <form
      action={action}
    >
      <h1 className="
        h-[24px] 
        font-[600] 
        text-[19px] 
        leading-[24px] 
        text-[#000000]
        mt-[18px]
      ">
        New Task
      </h1>
      <p className="
        h-[16px] 
        mb-[4px] 
        font-[400] 
        text-[13px] 
        leading-[16px] 
        text-[#24252C]
        mt-[17px]
      ">
        Name
      </p>
      <input
        name='name'
        type="text"
        required
        className="
          box-border 
          w-[283px] 
          h-[30px] 
          bg-[#FFFFFF] 
          border-solid 
          border 
          border-[#5F33E1] 
          shadow-[0px_10px_32px_rgba(0, 0, 0, 0.04)] 
          rounded-[15px]
          pl-[15px]
          font-[400]
          text-[12px]
          "
        placeholder="Name"
      ></input>
      <p className="
        mb-[9px] 
        w-[100%] 
        h-[16px] 
        mt-[14px] 
        font-[400] 
        text-[13px] 
        leading-[16px] 
        text-[#24252C]
      ">
        Priority
      </p>
      <div 
        className="
          flex 
          flex-row 
          gap-[14px]  
          h-[21px] 
          font-[400] 
          text-[11px] 
          leading-[14px
          text-center
        "
      >
        <button 
          type='button'
          name='high'
          onClick={clickHigh} 
          style={{
            backgroundColor: isActiveHigh ? '#FF7D53' : '#FFE9E1',
            color: isActiveHigh ? '#fff' : '#FF7D53',
            cursor: 'pointer',
          }}
          className="px-[18px] rounded-[7px]"
        >
          High
        </button>
        <button 
          type='button'
          name='medium'
          onClick={clickMedium} 
          style={{
            backgroundColor: isActiveMedium ? '#5F33E1' : '#EDE8FF',
            color: isActiveMedium ? '#fff' : '#5F33E1',
            cursor: 'pointer',
          }}
          className="px-[18px] rounded-[7px]"
        >
          Medium
        </button>
        <button 
          type='button'
          name='low'
          onClick={clickLow} 
          style={{
            backgroundColor: isActiveLow ? '#0087FF' : '#E3F2FF',
            color: isActiveLow ? '#fff' : '#0087FF',
            cursor: 'pointer',
          }}
          className="px-[18px] rounded-[7px]"
        >
          Low
        </button>
        <input           
          type='hidden' 
          name='priority'
          value={priority()}
        ></input>
      </div>
      <div className='h-[53px] text-red-500'>
        {state?.errors?.name && <p>{state.errors.name}</p>}
        {state?.errors?.priority && <p>{state.errors.priority}</p>}
        {state?.message && <p className='text-lime-500'>{state.message}</p>}
      </div>
      <div 
        className='relative flex flex-row justify-center items-center'
      >
        <button
          disabled={pending}
          type="submit"
          style={{
            cursor: 'pointer',
          }}
          className="
            relative 
            w-[109px] 
            h-[35px] 
            bg-[#5F33E1] 
            rounded-[7px] 
            flex 
            flex-row
            items-center justify-center 
          "
        >
          <div 
            style={{
              cursor: 'pointer',
            }}
            className='
              relative
              w-[22px] 
              h-[17px] 
              flex 
              flex-row
              justify-center items-center
            '
          >
            <Image
              preload 
              fill
              src={"/img/do/Vector.png"}
              alt="Add"
              sizes="22px" 
              style={{
                cursor: 'pointer',
              }}
            />
          </div>
        </button>
      </div>
    </form>
  );
}

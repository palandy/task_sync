"use client";
import { useRouter } from 'next/navigation';
import { type ElementRef, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import SideNav from './sidenav';
import Do from './do';

export default function Modal({children }: { children: React.ReactNode }) {
  const router = useRouter();
  const dialogRef = useRef<ElementRef<'dialog'>>(null);
  useEffect(() => {
    if (!dialogRef.current?.open) {
      dialogRef.current?.showModal();
    }
  }, []);

  return createPortal(
    <div className="
      fixed
      inset-0 
      flex 
      flex-row
      items-center 
      justify-center 
      bg-black opacity-42
      z-1000    
    ">
      <dialog ref={dialogRef} 
        className='
          w-[331px] 
          h-[268px] 
          bg-[#fff] 
          shadow-[0px_4px_32px_rgba(0, 0, 0, 0.04)] 
          rounded-[15px]
          px-[25px]
          text-left
          m-auto
        '
      >
        {children}
        <Do classNames='left-[0px]' component='button' imagePath='/img/do/del.svg' urlPath=''/>
      </dialog>
    </div>,
    document.getElementById('modal-root')!
  );
}
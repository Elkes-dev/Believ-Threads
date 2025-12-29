"use client";

import { useFormStatus } from "react-dom";

export default function Button({children,onClick,withoutMarginTop,formButton,disabled}){

    const {pending} = useFormStatus();

    return(
        <>
            <button 
            disabled={disabled || (formButton && pending)}
            onClick={onClick}
            className={` bg-white border-threads-gray-light rounded-3xl ${!withoutMarginTop && "mt-4"} p-4 w-full disabled:bg-opacity-50 disabled:cursor-not-allowed hover:bg-gray-300 duration-150 `}>
                {children}
            </button>
        </>
    )
}
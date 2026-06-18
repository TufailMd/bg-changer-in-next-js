'use client'
import { Button } from "@/components/ui/button"
import { useState } from "react";

export const Dashboard = () => {

    const btns = [
        {
            name: "Default",
            className: "bg-olive-400"
        },
        {
            name: "Green",
            className: "bg-green-400"
        },
        {
            name: "Red",
            className: "bg-red-400"
        },
        {
            name: "Blue",
            className: "bg-blue-400"
        },
        {
            name: "Yellow",
            className: "bg-yellow-400"
        },
        {
            name: "Purple",
            className: "bg-purple-400"
        },
        {
            name: "Pink",
            className: "bg-pink-400"
        },
        {
            name: "Orange",
            className: "bg-orange-400"
        },
        {
            name: "Teal",
            className: "bg-teal-400"
        },

    ];


    const [color, setColor] = useState('bg-olive-400');
    return (
        <div className='w-full h-screen flex flex-col justify-center items-center gap-10'>

            <div className={`${color} w-[90%] h-[75%] flex justify-start items-start rounded border shadow-xl transition-colors duration-500 `}>
                <div className="text-xl font-semibold p-4 text-center">
                    {color.split("-")[1].toUpperCase()}
                </div>
            </div>
            <div className='w-[90%] h-[10%] flex justify-center items-center rounded border '>
                <div className='w-[80%] flex justify-between rounded'>
                    {btns.map((btn) => (
                        <Button
                            key={btn.name}

                            className={`
                            ${btn.className} px-8 py-6 text-lg rounded-xl cursor-pointer
                            ${color === btn.className ? "ring-4 scale-110 shadow-lg" : ""}
                            transition-all
                            `}
                            size="lg"
                            onClick={() => setColor(btn.className)}
                        >
                            {btn.name}
                        </Button>
                    ))}

                </div>
            </div>

        </div>
    )
}

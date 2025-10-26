import { useEffect, useState } from "react"
import Interfaces from "../interfaces";

const Coordinate = ({coordinate}) => {
    const coorDiv = document.getElementById("coordinate");
    useEffect(() => {
        if (coorDiv){
            coorDiv.innerText = `x: ${coordinate.x}, y: ${coordinate.y}`
        }
    })
    return (
        <div className='absolute flex items-center w-32 h-8 rounded-xl p-2 text-gray-950 translate-x-2 translate-y-2 top-0 bg-white z-10' id='coordinate'>
        </div>
    )
}

export default Coordinate
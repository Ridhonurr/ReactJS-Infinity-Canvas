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
        <div className='absolute flex items-center h-8 rounded-lg py-2 px-8 text-gray-950 top-2 start-2 bg-white z-10' id='coordinate'>
        </div>
    )
}

export default Coordinate
import { useEffect, useRef } from "react";
import {RectangleShape} from "../models/shape";

const Canvas = ({setCoordinate, ...props}) => {
    const canvasRef = useRef(null);
    const camera = useRef({ x: 0, y: 0, zoom: 1 });
    const isPanning = useRef(false);
    const start = useRef({ x: 0, y: 0 });
    const isDragKotak = useRef(false);
    const pool = useRef([]);
    
    const objectKotak = new RectangleShape();
    objectKotak.set({width: 100, height: 400, x: 1000, y: 230})
    
    const kotak = useRef(objectKotak.get());

    const renderKotak = (ctx, x, y) => {
        kotak.current.position.x = x;
        kotak.current.position.y = y;
        ctx.fillRect(kotak.current.position.x + camera.current.x, kotak.current.position.y + camera.current.y, kotak.current.width, kotak.current.height);
    }
    const startPos = useRef({x: 0,y:0});
    const newPos = useRef({x: 100, y: 100});
    
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        const ctx = canvas.getContext("2d");
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        const draw = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            drawGrid(ctx);
            /**kotak akan seolah olah berjalan ketika kotak.x - camera.x */
            renderKotak(ctx, newPos.current.x,newPos.current.y);
            requestAnimationFrame(draw);
        };
        
        const drawGrid = (context) => {
            const gridSize = 64 * camera.current.zoom;
            const offsetX = (-camera.current.x * camera.current.zoom) % gridSize;
            const offsetY = (-camera.current.y * camera.current.zoom) % gridSize;
            
            context.beginPath();
            context.strokeStyle = "#111111";
            context.lineWidth = 0.5;
            
            for (let x = -offsetX; x < canvas.width; x += gridSize) {
                context.moveTo(x, 0);
                context.lineTo(x, canvas.height);
            }
            for (let y = -offsetY; y < canvas.height; y += gridSize) {
                context.moveTo(0, y);
                context.lineTo(canvas.width, y);
            }
            context.stroke();
        };
        
        
        // Mouse events
        const handleMouseDown = (e) => {
            const mouseX = e.clientX - camera.current.x;
            const mouseY = e.clientY - camera.current.y;

            if (
                mouseX > kotak.current.position.x &&
                mouseX < kotak.current.position.x + kotak.current.width &&
                mouseY > kotak.current.position.y &&
                mouseY < kotak.current.position.y + kotak.current.height
            ) {
                isDragKotak.current = true;
                startPos.current = {
                    x: e.clientX - kotak.current.position.x,
                    y: e.clientY - kotak.current.position.y
                }
                return;
            }
            else {
                isPanning.current = true;
                start.current.x = e.clientX - camera.current.x;
                start.current.y = e.clientY - camera.current.y;
                setCoordinate({x: start.current.x.toFixed(0), y: start.current.y.toFixed(0)});
            }
        };

        const handleMouseUp = () => {
            isPanning.current = false;
            isDragKotak.current = false;
        };

        const handleMouseMove = (e) => {
            canvas.style.cursor = isDragKotak.current ? "grabbing" : isPanning.current ? "move" : "default";

            if (isDragKotak.current) {
                newPos.current.x = e.clientX - startPos.current.x;
                newPos.current.y = e.clientY - startPos.current.y;
                return;
            }
            if (isPanning.current){
                camera.current.x = e.clientX - start.current.x;
                camera.current.y = e.clientY - start.current.y;
                
            }
        };

        // Attach events to canvas
        canvas.addEventListener("mousedown", handleMouseDown);
        canvas.addEventListener("mouseup", handleMouseUp);
        canvas.addEventListener("mousemove", handleMouseMove);

        // Start rendering
        draw();

        // Cleanup to prevent leaks
        return () => {
            canvas.removeEventListener("mousedown", handleMouseDown);
            canvas.removeEventListener("mouseup", handleMouseUp);
            canvas.removeEventListener("mousemove", handleMouseMove);
        };
    }, [setCoordinate]);

    return <canvas ref={canvasRef} {...props} />;
};

export default Canvas;

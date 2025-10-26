import { useEffect, useRef } from "react";
import { RectangleShape } from "../models/shape";

const Canvas = ({setCoordinate, ...props}) => {
    const canvasRef = useRef(null);
    const camera = useRef({ x: 0, y: 0, zoom: 1 });
    const isPanning = useRef(false);
    const start = useRef({ x: 0, y: 0 });
    const startPos = useRef({x: 0, y:0});
    const pool = useRef([
        { id: "A", shape: new RectangleShape({ color: "#000",width: 100, height: 80, x: 200, y: 150 }), isDragging: false },
        { id: "B", shape: new RectangleShape({ color: "#a0f277",width: 120, height: 100, x: 400, y: 250 }), isDragging: false },
        { id: "C", shape: new RectangleShape({ color: "#afc231",width: 900, height: 60, x: 700, y: 300 }), isDragging: false },
    ]);

    const renderKotak = (ctx, x, y, w, h, name, color) => {
        ctx.save();
        ctx.translate(x + camera.current.x, y + camera.current.y);
        ctx.scale(camera.current.zoom, camera.current.zoom);

        ctx.fillStyle = color;
        ctx.fillRect(0, 0, w, h);
        
        ctx.fillStyle = "#fff";
        ctx.font = "14px sans-serif";
        ctx.fillText(name, 10, 20);

        ctx.restore();
        };

    
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        
        const ctx = canvas.getContext("2d");
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        
        
        const draw = () => {
            ctx.save();
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            ctx.translate(canvas.width / 2, canvas.height / 2);   // pindahkan pusat ke tengah layar
            ctx.scale(camera.current.zoom, camera.current.zoom);  // skala tampilan (zoom)
            ctx.translate(-camera.current.x, -camera.current.y);  // geser kamera ke posisi (x,y)
            
            pool.current.forEach(obj => {
                const { color, position, width, height } = obj.shape.get();
                renderKotak(ctx, position.x, position.y, width, height, obj.id, color);
            });
            ctx.restore();
            requestAnimationFrame(draw);
        };
        
        
        // Mouse events
        const handleMouseDown = (e) => {
            const mouseX = e.clientX - camera.current.x;
            const mouseY = e.clientY - camera.current.y;
            
            let selected = null;
            for (let obj of pool.current) {
                const { position, width, height } = obj.shape.get();
                if (
                mouseX > position.x &&
                mouseX < position.x + width &&
                mouseY > position.y &&
                mouseY < position.y + height
                ) {
                selected = obj;
                break;
                }
            }

            if (selected) {
                selected.isDragging = true;
                startPos.current = {
                x: e.clientX - selected.shape.get().position.x,
                y: e.clientY - selected.shape.get().position.y
                };
            } else {
                isPanning.current = true;
                start.current.x = e.clientX - camera.current.x;
                start.current.y = e.clientY - camera.current.y;
            }
        };


        const handleMouseUp = () => {
            isPanning.current = false;
            pool.current.forEach(obj => obj.isDragging = false);
        };


        const handleMouseMove = (e) => {
            const active = pool.current.find(obj => obj.isDragging);
            if (active) {
                const shape = active.shape.get();
                shape.position.x = e.clientX - startPos.current.x;
                shape.position.y = e.clientY - startPos.current.y;
                return;
            }

            if (isPanning.current) {
                camera.current.x = start.current.x - (e.clientX - dragStart.current.x) / camera.current.zoom;
                camera.current.y = start.current.y - (e.clientY - dragStart.current.y) / camera.current.zoom;
            }
        };

        const handleWheel = (e) => {
            e.preventDefault();
            const zoomIntensity = 0.1;
            const direction = e.deltaY > 0 ? -1 : 1;
            camera.current.zoom *= 1 + direction * zoomIntensity;
            camera.current.zoom = Math.min(Math.max(camera.current.zoom, 0.2), 5);
        }

        // Attach events to canvas
        canvas.addEventListener("mousedown", handleMouseDown);
        canvas.addEventListener("mouseup", handleMouseUp);
        canvas.addEventListener("mousemove", handleMouseMove);
        canvas.addEventListener("wheel",handleWheel);

        // Start rendering
        draw();

        // Cleanup to prevent leaks
        return () => {
            canvas.removeEventListener("mousedown", handleMouseDown);
            canvas.removeEventListener("mouseup", handleMouseUp);
            canvas.removeEventListener("mousemove", handleMouseMove);
            canvas.removeEventListener("wheel",handleWheel);
        };
    }, [setCoordinate]);

    return <canvas ref={canvasRef} {...props} />;
};

export default Canvas;

import { useEffect, useRef } from "react";

const Canvas3D = () => {
const canvasRef = useRef(null);

useEffect(() => {
const canvas = canvasRef.current;
const gl = canvas.getContext("webgl");
if (!gl) {
    alert("WebGL tidak didukung browser ini");
    return;
}

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Shader sumber (GLSL)
const vertexShaderSrc = `
    attribute vec3 position;
    uniform mat4 uProjection;
    uniform mat4 uView;
    void main() {
    gl_Position = uProjection * uView * vec4(position, 1.0);
    }
`;

const fragmentShaderSrc = `
    precision mediump float;
    void main() {
    gl_FragColor = vec4(0.2, 0.2, 0.2, 1.0);
    }
`;

function createShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    console.error("Shader error:", gl.getShaderInfoLog(shader));
    }
    return shader;
}

const vertexShader = createShader(gl.VERTEX_SHADER, vertexShaderSrc);
const fragmentShader = createShader(gl.FRAGMENT_SHADER, fragmentShaderSrc);

const program = gl.createProgram();
gl.attachShader(program, vertexShader);
gl.attachShader(program, fragmentShader);
gl.linkProgram(program);
gl.useProgram(program);

// Membuat grid lines
const size = 50;
const step = 1;
const vertices = [];
for (let i = -size; i <= size; i += step) {
    vertices.push(-size, 0, i, size, 0, i);
    vertices.push(i, 0, -size, i, 0, size);
}
const vertexBuffer = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vertices), gl.STATIC_DRAW);

const positionLoc = gl.getAttribLocation(program, "position");
gl.enableVertexAttribArray(positionLoc);
gl.vertexAttribPointer(positionLoc, 3, gl.FLOAT, false, 0, 0);

// Matrix helper
const mat4 = {
    perspective: (out, fovy, aspect, near, far) => {
    const f = 1.0 / Math.tan(fovy / 2);
    out[0] = f / aspect;
    out[1] = 0;
    out[2] = 0;
    out[3] = 0;
    out[4] = 0;
    out[5] = f;
    out[6] = 0;
    out[7] = 0;
    out[8] = 0;
    out[9] = 0;
    out[10] = (far + near) / (near - far);
    out[11] = -1;
    out[12] = 0;
    out[13] = 0;
    out[14] = (2 * far * near) / (near - far);
    out[15] = 0;
    return out;
    },
    lookAt: (out, eye, center, up) => {
    const [ex, ey, ez] = eye;
    const [cx, cy, cz] = center;
    const [ux, uy, uz] = up;

    let zx = ex - cx,
        zy = ey - cy,
        zz = ez - cz;
    let len = Math.hypot(zx, zy, zz);
    zx /= len;
    zy /= len;
    zz /= len;

    let xx = uy * zz - uz * zy;
    let xy = uz * zx - ux * zz;
    let xz = ux * zy - uy * zx;
    len = Math.hypot(xx, xy, xz);
    xx /= len;
    xy /= len;
    xz /= len;

    let yx = zy * xz - zz * xy;
    let yy = zz * xx - zx * xz;
    let yz = zx * xy - zy * xx;

    out[0] = xx;
    out[1] = yx;
    out[2] = zx;
    out[3] = 0;
    out[4] = xy;
    out[5] = yy;
    out[6] = zy;
    out[7] = 0;
    out[8] = xz;
    out[9] = yz;
    out[10] = zz;
    out[11] = 0;
    out[12] = -(xx * ex + xy * ey + xz * ez);
    out[13] = -(yx * ex + yy * ey + yz * ez);
    out[14] = -(zx * ex + zy * ey + zz * ez);
    out[15] = 1;
    return out;
    },
};

// Kamera
let angle = 0;
function render() {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.clearColor(0.05, 0.05, 0.05, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    const projection = mat4.perspective([], Math.PI / 3, canvas.width / canvas.height, 0.1, 1000);
    const view = mat4.lookAt([], [Math.sin(angle) * 10, 10, Math.cos(angle) * 10], [0, 0, 0], [0, 1, 0]);

    const uProjection = gl.getUniformLocation(program, "uProjection");
    const uView = gl.getUniformLocation(program, "uView");
    gl.uniformMatrix4fv(uProjection, false, projection);
    gl.uniformMatrix4fv(uView, false, view);

    gl.drawArrays(gl.LINES, 0, vertices.length / 3);

    angle += 0.01; // rotasi kamera
    requestAnimationFrame(render);
}

render();
}, []);

return <canvas ref={canvasRef} className="bg-black" />;
};

export default Canvas3D;

function init() {
const canvas = document.getElementById('gl-canvas');
const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');

if (!gl) {
  console.error('WebGL no es compatible con este navegador.');
  return;
}

// Definir los vértices del triángulo
const vertices = new Float32Array([
  -0.5, -0.5,
   0.5, -0.5,
   0.0,  0.5
]);

// Crear un buffer de vértices WebGL
const vertexBuffer = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

// Definir el shader program WebGL
const vertexShaderSource = `
  attribute vec2 position;
  void main() {
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragmentShaderSource = `
  precision mediump float;
  void main() {
    gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0); // Rojo
  }
`;



const vertexShader = gl.createShader(gl.VERTEX_SHADER);
gl.shaderSource(vertexShader, vertexShaderSource);
gl.compileShader(vertexShader);

const fragmentShader = gl.createShader(gl.FRAGMENT_SHADER);
gl.shaderSource(fragmentShader, fragmentShaderSource);
gl.compileShader(fragmentShader);

// Crear el shader program WebGL
const program = gl.createProgram();
gl.attachShader(program, vertexShader);
gl.attachShader(program, fragmentShader);
gl.linkProgram(program);
gl.useProgram(program);

if (!gl.getShaderParameter(vertexShader, gl.COMPILE_STATUS)) {
  console.error('Error al compilar el vertex shader:', gl.getShaderInfoLog(vertexShader));
}
if (!gl.getShaderParameter(fragmentShader, gl.COMPILE_STATUS)) {
  console.error('Error al compilar el fragment shader:', gl.getShaderInfoLog(fragmentShader));
}
if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
  console.error('Error al enlazar el shader program:', gl.getProgramInfoLog(program));
}
if (!vertexBuffer) {
  console.error('Error al crear el buffer de vértices.');
  return;
}
// Dibujar el triángulo
function draw() {
  // Limpiar la pantalla
  gl.clearColor(1.0, 1.0,1.0,1.0);
  gl.clear(gl.COLOR_BUFFER_BIT);

  // Asignar los vértices al buffer de vértices WebGL
  gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);

  const positionAttributeLocation = gl.getAttribLocation(program, 'position');

  gl.vertexAttribPointer(positionAttributeLocation, 2, gl.FLOAT, false, 0, 0);
gl.enableVertexAttribArray(positionAttributeLocation );

  // Dibujar el triángulo
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}

// Llamar al método draw para dibujar el triángulo por primera vez
draw();

// Actualizar la pantalla cada segundo
setInterval(draw, 1000);
}
 init();
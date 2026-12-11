"use client";

import { useEffect, useRef } from "react";

interface LiquidCanvasProps {
  imageSrc: string;
  resolution?: number;
  cursorSize?: number;
  cursorPower?: number;
  distortionPower?: number;
}

const VERTEX_SHADER = `
  precision highp float;
  varying vec2 vUv;
  attribute vec2 a_position;
  varying vec2 vL;
  varying vec2 vR;
  varying vec2 vT;
  varying vec2 vB;
  uniform vec2 u_texel;

  void main () {
    vUv = .5 * (a_position + 1.);
    vL = vUv - vec2(u_texel.x, 0.);
    vR = vUv + vec2(u_texel.x, 0.);
    vT = vUv + vec2(0., u_texel.y);
    vB = vUv - vec2(0., u_texel.y);
    gl_Position = vec4(a_position, 0., 1.);
  }
`;

const SPLAT_FRAGMENT = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  uniform sampler2D u_input_texture;
  uniform float u_ratio;
  uniform vec3 u_point_value;
  uniform vec2 u_point;
  uniform float u_point_size;

  void main () {
    vec2 p = vUv - u_point.xy;
    p.x *= u_ratio;
    vec3 splat = .6 * pow(2., -dot(p, p) / u_point_size) * u_point_value;
    vec3 base = texture2D(u_input_texture, vUv).xyz;
    gl_FragColor = vec4(base + splat, 1.);
  }
`;

const DIVERGENCE_FRAGMENT = `
  precision highp float;
  precision highp sampler2D;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D u_velocity_texture;

  void main () {
    float L = texture2D(u_velocity_texture, vL).x;
    float R = texture2D(u_velocity_texture, vR).x;
    float T = texture2D(u_velocity_texture, vT).y;
    float B = texture2D(u_velocity_texture, vB).y;
    float div = .25 * (R - L + T - B);
    gl_FragColor = vec4(div, 0., 0., 1.);
  }
`;

const PRESSURE_FRAGMENT = `
  precision highp float;
  precision highp sampler2D;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D u_pressure_texture;
  uniform sampler2D u_divergence_texture;

  void main () {
    float L = texture2D(u_pressure_texture, vL).x;
    float R = texture2D(u_pressure_texture, vR).x;
    float T = texture2D(u_pressure_texture, vT).x;
    float B = texture2D(u_pressure_texture, vB).x;
    float divergence = texture2D(u_divergence_texture, vUv).x;
    float pressure = (L + R + B + T - divergence) * .25;
    gl_FragColor = vec4(pressure, 0., 0., 1.);
  }
`;

const GRADIENT_SUBTRACT_FRAGMENT = `
  precision highp float;
  precision highp sampler2D;
  varying highp vec2 vUv;
  varying highp vec2 vL;
  varying highp vec2 vR;
  varying highp vec2 vT;
  varying highp vec2 vB;
  uniform sampler2D u_pressure_texture;
  uniform sampler2D u_velocity_texture;

  void main () {
    float L = texture2D(u_pressure_texture, vL).x;
    float R = texture2D(u_pressure_texture, vR).x;
    float T = texture2D(u_pressure_texture, vT).x;
    float B = texture2D(u_pressure_texture, vB).x;
    vec2 velocity = texture2D(u_velocity_texture, vUv).xy;
    velocity.xy -= vec2(R - L, T - B);
    gl_FragColor = vec4(velocity, 0., 1.);
  }
`;

const ADVECTION_FRAGMENT = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  uniform sampler2D u_velocity_texture;
  uniform sampler2D u_input_texture;
  uniform vec2 u_texel;
  uniform vec2 u_output_textel;
  uniform float u_dt;
  uniform float u_dissipation;

  vec4 bilerp (sampler2D sam, vec2 uv, vec2 tsize) {
    vec2 st = uv / tsize - 0.5;
    vec2 iuv = floor(st);
    vec2 fuv = fract(st);
    vec4 a = texture2D(sam, (iuv + vec2(0.5, 0.5)) * tsize);
    vec4 b = texture2D(sam, (iuv + vec2(1.5, 0.5)) * tsize);
    vec4 c = texture2D(sam, (iuv + vec2(0.5, 1.5)) * tsize);
    vec4 d = texture2D(sam, (iuv + vec2(1.5, 1.5)) * tsize);
    return mix(mix(a, b, fuv.x), mix(c, d, fuv.x), fuv.y);
  }

  void main () {
    vec2 coord = vUv - u_dt * bilerp(u_velocity_texture, vUv, u_texel).xy * u_texel;
    vec4 result = bilerp(u_input_texture, coord, u_output_textel);
    float decay = 1.0 + u_dissipation * u_dt;
    gl_FragColor = result / decay;
  }
`;

const DISPLAY_FRAGMENT = `
  precision highp float;
  precision highp sampler2D;
  varying vec2 vUv;
  uniform float u_ratio;
  uniform float u_img_ratio;
  uniform float u_disturb_power;
  uniform sampler2D u_output_texture;
  uniform sampler2D u_img_texture;

  vec2 get_img_uv () {
    vec2 uv = vUv;
    uv.y = 1.0 - uv.y;
    if (u_ratio > u_img_ratio) {
      float scale = u_ratio / u_img_ratio;
      uv.y = (uv.y - 0.5) / scale + 0.5;
    } else {
      float scale = u_img_ratio / u_ratio;
      uv.x = (uv.x - 0.5) / scale + 0.5;
    }
    return uv;
  }

  void main () {
    vec3 fluid = texture2D(u_output_texture, vUv).rgb;
    vec2 vel = fluid.xy * u_disturb_power * 0.08;
    vec2 uv = clamp(get_img_uv() - vel, 0.002, 0.998);
    vec4 img = texture2D(u_img_texture, uv);
    float specular = clamp(length(fluid.xy) * 0.14, 0.0, 0.25);
    vec3 color = img.rgb + vec3(0.84, 1.0, 0.0) * specular * 0.28 + vec3(specular * 0.18);
    gl_FragColor = vec4(color, 1.0);
  }
`;

interface FBO {
  texture: WebGLTexture;
  fbo: WebGLFramebuffer;
  width: number;
  height: number;
  attach: (id: number) => number;
}

interface DoubleFBO {
  width: number;
  height: number;
  texelSizeX: number;
  texelSizeY: number;
  read: () => FBO;
  write: () => FBO;
  swap: () => void;
}

interface ShaderProgram {
  program: WebGLProgram;
  uniforms: Record<string, WebGLUniformLocation | null>;
}

export default function LiquidCanvas({
  imageSrc,
  resolution = 3,
  cursorSize = 0.5,
  cursorPower = 0.3,
  distortionPower = 0.45,
}: LiquidCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { alpha: true });
    if (!gl) return;

    const floatExt = gl.getExtension("OES_texture_float");
    gl.getExtension("OES_texture_float_linear");

    const simRes = Math.max(64, Math.round(resolution * 48));
    const texType = floatExt ? gl.FLOAT : gl.UNSIGNED_BYTE;
    const mappedPointSize = 0.0004 * (0.5 + ((cursorSize - 0.1) * 4.5) / 0.9);
    const mappedPower = 5 + ((cursorPower - 0.1) * 45) / 0.9;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const createProgram = (fragSource: string): ShaderProgram | null => {
      const vs = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
      const fs = compileShader(gl.FRAGMENT_SHADER, fragSource);
      if (!vs || !fs) return null;
      const program = gl.createProgram();
      if (!program) return null;
      gl.attachShader(program, vs);
      gl.attachShader(program, fs);
      gl.linkProgram(program);

      const uniforms: Record<string, WebGLUniformLocation | null> = {};
      const count = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < count; i++) {
        const info = gl.getActiveUniform(program, i);
        if (info) {
          uniforms[info.name] = gl.getUniformLocation(program, info.name);
        }
      }
      return { program, uniforms };
    };

    const splatProg = createProgram(SPLAT_FRAGMENT);
    const divProg = createProgram(DIVERGENCE_FRAGMENT);
    const pressProg = createProgram(PRESSURE_FRAGMENT);
    const gradProg = createProgram(GRADIENT_SUBTRACT_FRAGMENT);
    const advProg = createProgram(ADVECTION_FRAGMENT);
    const dispProg = createProgram(DISPLAY_FRAGMENT);
    if (!splatProg || !divProg || !pressProg || !gradProg || !advProg || !dispProg) {
      return;
    }

    const quadBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, -1, 1, 1, 1, 1, -1]),
      gl.STATIC_DRAW
    );
    const indexBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
    gl.bufferData(
      gl.ELEMENT_ARRAY_BUFFER,
      new Uint16Array([0, 1, 2, 0, 2, 3]),
      gl.STATIC_DRAW
    );

    const blit = (target: FBO | null, prog: ShaderProgram) => {
      gl.useProgram(prog.program);
      const posLoc = gl.getAttribLocation(prog.program, "a_position");
      gl.enableVertexAttribArray(posLoc);
      gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

      if (target) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, target.fbo);
        gl.viewport(0, 0, target.width, target.height);
      } else {
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight);
      }
      gl.drawElements(gl.TRIANGLES, 6, gl.UNSIGNED_SHORT, 0);
    };

    const createFBO = (w: number, h: number, filter: number): FBO => {
      gl.activeTexture(gl.TEXTURE0);
      const texture = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, texType, null);

      const fbo = gl.createFramebuffer()!;
      gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
      gl.framebufferTexture2D(
        gl.FRAMEBUFFER,
        gl.COLOR_ATTACHMENT0,
        gl.TEXTURE_2D,
        texture,
        0
      );
      gl.viewport(0, 0, w, h);
      gl.clear(gl.COLOR_BUFFER_BIT);

      return {
        texture,
        fbo,
        width: w,
        height: h,
        attach(id: number) {
          gl.activeTexture(gl.TEXTURE0 + id);
          gl.bindTexture(gl.TEXTURE_2D, texture);
          return id;
        },
      };
    };

    const createDoubleFBO = (w: number, h: number, filter: number): DoubleFBO => {
      let fbo1 = createFBO(w, h, filter);
      let fbo2 = createFBO(w, h, filter);
      return {
        width: w,
        height: h,
        texelSizeX: 1 / w,
        texelSizeY: 1 / h,
        read: () => fbo1,
        write: () => fbo2,
        swap: () => {
          const tmp = fbo1;
          fbo1 = fbo2;
          fbo2 = tmp;
        },
      };
    };

    const filter = floatExt ? gl.LINEAR : gl.NEAREST;
    let ratio = 16 / 9;
    let imgRatio = 16 / 9;

    const resizeCanvas = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(canvas.clientWidth * dpr));
      canvas.height = Math.max(1, Math.floor(canvas.clientHeight * dpr));
      ratio = canvas.width / canvas.height;
    };
    resizeCanvas();

    const simW = Math.round(simRes * Math.max(1, ratio));
    const simH = simRes;
    const velocity = createDoubleFBO(simW, simH, filter);
    const outputColor = createDoubleFBO(simW, simH, filter);
    const divergence = createFBO(simW, simH, gl.NEAREST);
    const pressure = createDoubleFBO(simW, simH, gl.NEAREST);

    const imgTexture = gl.createTexture()!;
    let imgLoaded = false;
    const image = new Image();
    image.src = imageSrc;
    image.onload = () => {
      imgRatio = image.naturalWidth / image.naturalHeight;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, imgTexture);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      imgLoaded = true;
    };

    const pointer = {
      x: 0.65,
      y: 0.5,
      dx: 0.015,
      dy: -0.01,
      moved: true, // subtle initial ripple on entrance
    };

    const updatePointer = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = (clientX - rect.left) / rect.width;
      const ny = 1 - (clientY - rect.top) / rect.height;
      pointer.dx = (nx - pointer.x) * mappedPower;
      pointer.dy = (ny - pointer.y) * mappedPower;
      pointer.x = nx;
      pointer.y = ny;
      pointer.moved = Math.abs(pointer.dx) > 0 || Math.abs(pointer.dy) > 0;
    };

    const onPointerMove = (e: PointerEvent) => {
      updatePointer(e.clientX, e.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches[0]) {
        updatePointer(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("resize", resizeCanvas);

    let rafId = 0;
    let lastTime = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.0166);
      lastTime = now;

      if (pointer.moved) {
        pointer.moved = false;
        gl.useProgram(splatProg.program);
        gl.uniform1i(splatProg.uniforms.u_input_texture, velocity.read().attach(0));
        gl.uniform1f(splatProg.uniforms.u_ratio, ratio);
        gl.uniform2f(splatProg.uniforms.u_point, pointer.x, pointer.y);
        gl.uniform3f(splatProg.uniforms.u_point_value, pointer.dx, pointer.dy, 0);
        gl.uniform1f(splatProg.uniforms.u_point_size, mappedPointSize);
        blit(velocity.write(), splatProg);
        velocity.swap();

        gl.uniform1i(splatProg.uniforms.u_input_texture, outputColor.read().attach(0));
        gl.uniform3f(
          splatProg.uniforms.u_point_value,
          pointer.dx * 0.25,
          pointer.dy * 0.25,
          0.35
        );
        blit(outputColor.write(), splatProg);
        outputColor.swap();
      }

      // Divergence
      gl.useProgram(divProg.program);
      gl.uniform2f(divProg.uniforms.u_texel, velocity.texelSizeX, velocity.texelSizeY);
      gl.uniform1i(divProg.uniforms.u_velocity_texture, velocity.read().attach(0));
      blit(divergence, divProg);

      // Pressure Jacobi iterations
      gl.useProgram(pressProg.program);
      gl.uniform2f(pressProg.uniforms.u_texel, velocity.texelSizeX, velocity.texelSizeY);
      gl.uniform1i(pressProg.uniforms.u_divergence_texture, divergence.attach(0));
      for (let i = 0; i < 12; i++) {
        gl.uniform1i(pressProg.uniforms.u_pressure_texture, pressure.read().attach(1));
        blit(pressure.write(), pressProg);
        pressure.swap();
      }

      // Gradient subtract
      gl.useProgram(gradProg.program);
      gl.uniform2f(gradProg.uniforms.u_texel, velocity.texelSizeX, velocity.texelSizeY);
      gl.uniform1i(gradProg.uniforms.u_pressure_texture, pressure.read().attach(0));
      gl.uniform1i(gradProg.uniforms.u_velocity_texture, velocity.read().attach(1));
      blit(velocity.write(), gradProg);
      velocity.swap();

      // Velocity advection
      gl.useProgram(advProg.program);
      gl.uniform2f(advProg.uniforms.u_texel, velocity.texelSizeX, velocity.texelSizeY);
      gl.uniform2f(advProg.uniforms.u_output_textel, velocity.texelSizeX, velocity.texelSizeY);
      gl.uniform1i(advProg.uniforms.u_velocity_texture, velocity.read().attach(0));
      gl.uniform1i(advProg.uniforms.u_input_texture, velocity.read().attach(0));
      gl.uniform1f(advProg.uniforms.u_dt, dt);
      gl.uniform1f(advProg.uniforms.u_dissipation, 1.35);
      blit(velocity.write(), advProg);
      velocity.swap();

      // Color/distortion field advection
      gl.uniform1i(advProg.uniforms.u_input_texture, outputColor.read().attach(1));
      gl.uniform1f(advProg.uniforms.u_dissipation, 1.75);
      blit(outputColor.write(), advProg);
      outputColor.swap();

      // Display pass
      if (imgLoaded) {
        gl.useProgram(dispProg.program);
        gl.uniform1f(dispProg.uniforms.u_ratio, ratio);
        gl.uniform1f(dispProg.uniforms.u_img_ratio, imgRatio);
        gl.uniform1f(dispProg.uniforms.u_disturb_power, distortionPower);
        gl.uniform1i(dispProg.uniforms.u_output_texture, outputColor.read().attach(0));
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, imgTexture);
        gl.uniform1i(dispProg.uniforms.u_img_texture, 1);
        blit(null, dispProg);
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [imageSrc, resolution, cursorSize, cursorPower, distortionPower]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute -top-[10%] -left-[10%] w-[120%] h-[120%] pointer-events-none"
      aria-hidden="true"
    />
  );
}

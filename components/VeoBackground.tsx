"use client"

import { Canvas, useFrame } from "@react-three/fiber"
import { useMemo, useRef } from "react"
import { Vector2, Color, Mesh, BufferGeometry, ShaderMaterial } from "three"

const VeoShader = {
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float iTime;
    uniform vec2 iResolution;
    varying vec2 vUv;

    // Simplex 2D noise
    vec3 permute(vec3 x) { return mod(((x*34.0)+1.0)*x, 289.0); }

    float snoise(vec2 v){
      const vec4 C = vec4(0.211324865405187, 0.366025403784439,
               -0.577350269189626, 0.024390243902439);
      vec2 i  = floor(v + dot(v, C.yy) );
      vec2 x0 = v -   i + dot(i, C.xx);
      vec2 i1;
      i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
      vec4 x12 = x0.xyxy + C.xxzz;
      x12.xy -= i1;
      i = mod(i, 289.0);
      vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
      + i.x + vec3(0.0, i1.x, 1.0 ));
      vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
      m = m*m ;
      m = m*m ;
      vec3 x = 2.0 * fract(p * C.www) - 1.0;
      vec3 h = abs(x) - 0.5;
      vec3 ox = floor(x + 0.5);
      vec3 a0 = x - ox;
      m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );
      vec3 g;
      g.x  = a0.x  * x0.x  + h.x  * x0.y;
      g.yz = a0.yz * x12.xz + h.yz * x12.yw;
      return 130.0 * dot(m, g);
    }

    void main() {
      vec2 uv = vUv;
      
      // Creating fluid motion with noise
      float time = iTime * 0.2;
      
      // Layer 1: Base Flow
      float n1 = snoise(uv * 3.0 + vec2(time * 0.5, time * 0.2));
      
      // Layer 2: Detail Flow
      float n2 = snoise(uv * 6.0 - vec2(time * 0.8, time * 0.4));
      
      // Layer 3: Interference
      float n3 = snoise(uv * 12.0 + vec2(n1, n2) * 2.0);
      
      // Mixing layers
      float mixed = n1 * 0.5 + n2 * 0.3 + n3 * 0.2;
      
      // Color Palette: Neo Black base, Veo Blue, Banana Yellow
      vec3 colorBlack = vec3(0.05, 0.05, 0.05); // #0A0A0A
      vec3 colorBlue = vec3(0.0, 0.94, 1.0);    // #00F0FF (Veo Blue)
      vec3 colorYellow = vec3(1.0, 0.84, 0.0);  // #FFD700 (Banana)
      
      // Interpolation logic
      vec3 finalColor = mix(colorBlack, colorBlue, smoothstep(-0.5, 0.5, n1));
      finalColor = mix(finalColor, colorYellow, smoothstep(0.2, 0.8, n2 * n3));
      
      // Adding deep shadows/contrast
      finalColor *= 0.8 + 0.4 * snoise(uv * 2.0 + time);

      gl_FragColor = vec4(finalColor, 1.0);
    }
  `
}

function ShaderPlane() {
  const mesh = useRef<Mesh<BufferGeometry, ShaderMaterial>>(null)
  
  const uniforms = useMemo(
    () => ({
      iTime: { value: 0 },
      iResolution: { value: new Vector2() },
    }),
    []
  )

  useFrame((state) => {
    const { clock } = state
    if (mesh.current) {
      mesh.current.material.uniforms.iTime.value = clock.getElapsedTime()
    }
  })

  return (
    <mesh ref={mesh} scale={[10, 10, 1]}>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        fragmentShader={VeoShader.fragmentShader}
        vertexShader={VeoShader.vertexShader}
        uniforms={uniforms}
      />
    </mesh>
  )
}

export function VeoBackground() {
  return (
    <div className="absolute inset-0 w-full h-full bg-neo-black">
      <Canvas camera={{ position: [0, 0, 1] }} dpr={[1, 2]}>
        <ShaderPlane />
      </Canvas>
      <div className="absolute inset-0 bg-neo-black/60 pointer-events-none" /> {/* Overlay for text readability */}
    </div>
  )
}

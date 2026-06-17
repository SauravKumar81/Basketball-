import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  WebGLRenderer,
  Scene,
  PerspectiveCamera,
  AmbientLight,
  DirectionalLight,
  PointLight,
  Mesh,
  SphereGeometry,
  MeshStandardMaterial,
  CanvasTexture
} from 'three';

export interface BallGradientConfig {
  stop1: string;
  stop2: string;
  stop3: string;
  stop4: string;
  ballLineColor: string;
  lineHighlight: string;
  glowFrom: string;
}

interface SVGBasketballProps {
  isHovered: boolean;
  setIsHovered: (val: boolean) => void;
  gradient: BallGradientConfig;
  slideId: number;
  isMacro?: boolean;
}

// Procedural high-fidelity texture generator for a realistic 3D basketball.
// Returns two HTML Canvas elements: one for the Diffuse (color) map and one for the Bump (leather pebbles + recessed lines) map.
function generateBasketballTextures(gradient: BallGradientConfig) {
  const width = 1024;
  const height = 512;

  const diffuseCanvas = document.createElement('canvas');
  diffuseCanvas.width = width;
  diffuseCanvas.height = height;
  const dCtx = diffuseCanvas.getContext('2d')!;

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = width;
  bumpCanvas.height = height;
  const bCtx = bumpCanvas.getContext('2d')!;

  const dData = dCtx.createImageData(width, height);
  const bData = bCtx.createImageData(width, height);

  // Helper to parse hexadecimal colors to RGB structures
  const parseHex = (hex: string) => {
    const h = hex.replace('#', '');
    const r = parseInt(h.substring(0, 2), 16);
    const g = parseInt(h.substring(2, 4), 16);
    const b = parseInt(h.substring(4, 6), 16);
    return { r, g, b };
  };

  const c1 = parseHex(gradient.stop1);
  const c2 = parseHex(gradient.stop2);
  const c3 = parseHex(gradient.stop3);
  const c4 = parseHex(gradient.stop4);
  const lineCol = parseHex(gradient.ballLineColor);
  const lineHigh = parseHex(gradient.lineHighlight);

  for (let v = 0; v < height; v++) {
    const vPct = v / (height - 1);
    
    // Smooth interpolations of custom layered colors for a rich leather shading
    let rBase = 0, gBase = 0, bBase = 0;
    if (vPct < 0.33) {
      const t = vPct / 0.33;
      rBase = c1.r + (c2.r - c1.r) * t;
      gBase = c1.g + (c2.g - c1.g) * t;
      bBase = c1.b + (c2.b - c1.b) * t;
    } else if (vPct < 0.66) {
      const t = (vPct - 0.33) / 0.33;
      rBase = c2.r + (c3.r - c2.r) * t;
      gBase = c2.g + (c3.g - c2.g) * t;
      bBase = c2.b + (c3.b - c2.b) * t;
    } else {
      const t = (vPct - 0.66) / 0.34;
      rBase = c3.r + (c4.r - c3.r) * t;
      gBase = c3.g + (c4.g - c3.g) * t;
      bBase = c3.b + (c4.b - c3.b) * t;
    }

    const phi = (vPct - 0.5) * Math.PI; // -PI/2 to PI/2
    const sinPhi = Math.sin(phi);
    const cosPhi = Math.cos(phi);

    for (let u = 0; u < width; u++) {
      const uPct = u / (width - 1);
      const theta = uPct * Math.PI * 2; // 0 to 2PI
      const sinTheta = Math.sin(theta);
      const cosTheta = Math.cos(theta);

      // Sphere 3D coordinates
      const x = cosPhi * cosTheta;
      const y = sinPhi;
      const z = cosPhi * sinTheta;

      // 1. BASKETBALL SEAMS AND INTEGRATED LINES MATH:
      const d1 = Math.abs(x); // vertical loop loop
      const d2 = Math.abs(y); // horizontal equator loop
      
      const cFactor = 1.35; // Curve warp factor
      const denom = Math.sqrt(1 + cFactor * cFactor * (x * x + z * z));
      const d3 = Math.abs(y - cFactor * x * z) / denom;
      const d4 = Math.abs(y + cFactor * x * z) / denom;

      const minDist = Math.min(d1, d2, d3, d4);

      // Width vectors
      const seamWidth = 0.024;
      const seamSoftness = 0.012;
      const highlightWidth = 0.038;

      let seamFactor = 0;
      if (minDist < seamWidth) {
        seamFactor = 1;
      } else if (minDist < seamWidth + seamSoftness) {
        seamFactor = 1 - (minDist - seamWidth) / seamSoftness;
      }

      let highlightFactor = 0;
      if (minDist >= seamWidth && minDist < highlightWidth) {
        highlightFactor = (1 - (minDist - seamWidth) / (highlightWidth - seamWidth)) * (1 - seamFactor) * 0.45;
      }

      // 2. HIGH-FIDELITY PEBBLY LEATHER PATTERN:
      const freqU = 220;
      const freqV = 110;
      const pU = Math.sin(uPct * Math.PI * freqU);
      const pV = Math.sin(vPct * Math.PI * freqV);
      
      // Organic noise simulation for natural looking skin/leather grains
      const noise = (Math.sin(u * 15.1 + v * 9.7) * 0.5 + 0.5) * 0.15;
      const pebbleIntensity = Math.max(0, Math.min(1, (pU * 0.5 + 0.5) * (pV * 0.5 + 0.5) * 0.85 + noise));

      // 3. COLOR AND SHADOW MIXING:
      let bumpVal = 128; // 128 is neutral height
      if (seamFactor > 0) {
        // Deeply recess the panel lines
        bumpVal = Math.round(128 - seamFactor * 105);
      } else {
        // Raise the leather pebbles elegantly
        bumpVal = Math.round(128 + pebbleIntensity * 48);
      }

      // Apply light surface shading directly into color map to compound realism
      const pebbleShade = 0.85 + pebbleIntensity * 0.15;
      let r = rBase * pebbleShade;
      let g = gBase * pebbleShade;
      let b = bBase * pebbleShade;

      if (seamFactor > 0) {
        // Paint black or premium accent lines inside grooves
        r = r * (1 - seamFactor) + lineCol.r * seamFactor;
        g = g * (1 - seamFactor) + lineCol.g * seamFactor;
        b = b * (1 - seamFactor) + lineCol.b * seamFactor;
      } else if (highlightFactor > 0) {
        // Subtle shiny gold, silver or highlight trim on groove shoulders
        r = r * (1 - highlightFactor) + lineHigh.r * highlightFactor;
        g = g * (1 - highlightFactor) + lineHigh.g * highlightFactor;
        b = b * (1 - highlightFactor) + lineHigh.b * highlightFactor;
      }

      const offset = (v * width + u) * 4;
      dData.data[offset] = Math.max(0, Math.min(255, r));
      dData.data[offset + 1] = Math.max(0, Math.min(255, g));
      dData.data[offset + 2] = Math.max(0, Math.min(255, b));
      dData.data[offset + 3] = 255;

      bData.data[offset] = bumpVal;
      bData.data[offset + 1] = bumpVal;
      bData.data[offset + 2] = bumpVal;
      bData.data[offset + 3] = 255;
    }
  }

  dCtx.putImageData(dData, 0, 0);
  bCtx.putImageData(bData, 0, 0);

  return { diffuseCanvas, bumpCanvas };
}

export default function SVGBasketball({ isHovered, setIsHovered, gradient, slideId, isMacro }: SVGBasketballProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Synchronized prop state ref for high fps canvas access
  const isMacroRef = useRef(false);
  useEffect(() => {
    isMacroRef.current = !!isMacro;
  }, [isMacro]);

  // References for ThreeJS integration to interact and update states cleanly
  const rendererRef = useRef<WebGLRenderer | null>(null);
  const sceneRef = useRef<Scene | null>(null);
  const cameraRef = useRef<PerspectiveCamera | null>(null);
  const meshRef = useRef<Mesh | null>(null);

  // Physics interaction system
  const isDragging = useRef(false);
  const prevPointerX = useRef(0);
  const prevPointerY = useRef(0);

  // Velocity vectors for the momentum inertia spin
  const spinVelocityY = useRef(0.007); // Rotation around Y-axis (comes from deltaX)
  const spinVelocityX = useRef(0.0);    // Rotation around X-axis (comes from deltaY)

  // 1. Initial 3D Scene setup and responsive canvas binding
  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    // Get current container bounds
    const width = containerRef.current.clientWidth || 210;
    const height = containerRef.current.clientHeight || 210;

    // A. Setup Renderer
    const renderer = new WebGLRenderer({
      canvas: canvasRef.current,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    rendererRef.current = renderer;

    // B. Setup Scene
    const scene = new Scene();
    sceneRef.current = scene;

    // C. Setup Camera
    const camera = new PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 6;
    cameraRef.current = camera;

    // D. Setup Studio Lights reflecting off custom leather
    const ambientLight = new AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    // Front high key light to capture crisp bump specular reflections
    const mainLight = new DirectionalLight(0xffffff, 2.2);
    mainLight.position.set(4, 5, 5);
    scene.add(mainLight);

    // Back rim point light for depth and gorgeous atmospheric contour highlights
    const rimLight = new PointLight(gradient.glowFrom, 3.5, 12);
    rimLight.position.set(-3, -3, -4);
    scene.add(rimLight);

    // E. Procedural Texture generation
    const { diffuseCanvas, bumpCanvas } = generateBasketballTextures(gradient);
    
    const diffuseTexture = new CanvasTexture(diffuseCanvas);
    const bumpTexture = new CanvasTexture(bumpCanvas);

    // F. Customize physical properties reflecting specific Slide Editions
    // Slide 5 (CHROME GLOSS) gets intense metal specular sheen
    const isChrome = slideId === 5;
    const isAurora = slideId === 6;
    const isNeon = slideId === 4;

    const roughness = isChrome ? 0.1 : isAurora ? 0.35 : isNeon ? 0.5 : 0.75;
    const metalness = isChrome ? 0.95 : isAurora ? 0.55 : isNeon ? 0.2 : 0.05;

    // G. Mesh Assembly
    const geometry = new SphereGeometry(2.1, 80, 80);
    const material = new MeshStandardMaterial({
      map: diffuseTexture,
      bumpMap: bumpTexture,
      bumpScale: isChrome ? 0.015 : 0.035, // chrome has flatter gloss reflection
      roughness: roughness,
      metalness: metalness
    });

    const mesh = new Mesh(geometry, material);
    // Align with a realistic upright rotation starting point
    mesh.rotation.x = 0.2;
    mesh.rotation.y = -1.2;
    scene.add(mesh);
    meshRef.current = mesh;

    // H. Seamless 60fps High Performance Animation Loop
    let animationId: number;
    const renderLoop = () => {
      if (meshRef.current) {
        // Apply ongoing rotations
        meshRef.current.rotation.y += spinVelocityY.current;
        meshRef.current.rotation.x += spinVelocityX.current;

        // Animate scale, horizontal shift and zoom dynamically
        const targetScale = isMacroRef.current ? 0.84 : 0.95;
        const targetPosX = 0.0;
        const targetCamZ = isMacroRef.current ? 5.8 : 6.0;

        meshRef.current.scale.x += (targetScale - meshRef.current.scale.x) * 0.085;
        meshRef.current.scale.y += (targetScale - meshRef.current.scale.y) * 0.085;
        meshRef.current.scale.z += (targetScale - meshRef.current.scale.z) * 0.085;

        meshRef.current.position.x += (targetPosX - meshRef.current.position.x) * 0.085;

        if (cameraRef.current) {
          cameraRef.current.position.z += (targetCamZ - cameraRef.current.position.z) * 0.085;
        }

        // Decelerations: return to calm horizontal spin when not dragged
        if (!isDragging.current) {
          // Attenuate horizontal rotational velocity back to baseline continuous spin speed
          const baseSpinSpeed = 0.007;
          spinVelocityY.current += (baseSpinSpeed - spinVelocityY.current) * 0.035;

          // Decay vertical rotation velocity back to resting zero state
          spinVelocityX.current *= 0.95;
        } else {
          // If dragging, slowly bleed velocity to make user spin feel responsive but weighted
          spinVelocityY.current *= 0.88;
          spinVelocityX.current *= 0.88;
        }
      }

      renderer.render(scene, camera);
      animationId = requestAnimationFrame(renderLoop);
    };
    renderLoop();

    // Clean up on component destroy or slide change
    return () => {
      cancelAnimationFrame(animationId);
      geometry.dispose();
      material.dispose();
      diffuseTexture.dispose();
      bumpTexture.dispose();
      renderer.dispose();
    };
  }, [slideId, gradient]);

  // 2. Responsive Auto-Resizing Observer
  useEffect(() => {
    if (!containerRef.current || !rendererRef.current || !cameraRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;
        if (rendererRef.current && cameraRef.current) {
          rendererRef.current.setSize(width, height);
          cameraRef.current.aspect = width / height;
          cameraRef.current.updateProjectionMatrix();
        }
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // 3. Handling tactile gestures
  const handlePointerDown = (e: React.PointerEvent) => {
    isDragging.current = true;
    prevPointerX.current = e.clientX;
    prevPointerY.current = e.clientY;
    // Bind pointer captures to allow fluid dragging outside container frame
    (e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging.current || !meshRef.current) {
      return;
    }

    const deltaX = e.clientX - prevPointerX.current;
    const deltaY = e.clientY - prevPointerY.current;

    prevPointerX.current = e.clientX;
    prevPointerY.current = e.clientY;

    // Horizontal swipe rotates mesh around vertical Y axis, vertical rotates around X
    meshRef.current.rotation.y += deltaX * 0.007;
    meshRef.current.rotation.x += deltaY * 0.007;

    // Direct input accumulation for momentum release values
    spinVelocityY.current = deltaX * 0.018;
    spinVelocityX.current = deltaY * 0.018;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    isDragging.current = false;
    // Release capture cleanly
    try {
      (e.currentTarget as HTMLDivElement).releasePointerCapture(e.pointerId);
    } catch (err) {
      // Ignored if element unmounted during release
    }

    // Clamp total releases to prevent uncontrollable super spinning
    spinVelocityY.current = Math.max(-0.15, Math.min(0.15, spinVelocityY.current));
    spinVelocityX.current = Math.max(-0.15, Math.min(0.15, spinVelocityX.current));
  };

  return (
    <div
      className="relative w-full h-full flex items-center justify-center select-none cursor-grab active:cursor-grabbing touch-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        isDragging.current = false;
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
    >
      {/* 1. Dynamic Outer ambient glow pulsing with slide color */}
      <div
        className="absolute w-[80%] h-[80%] rounded-full blur-3xl pointer-events-none transition-all duration-1000"
        style={{
          background: `radial-gradient(circle, ${gradient.glowFrom}38 0%, transparent 70%)`,
          transform: 'scale(1.05)',
          opacity: 0.8,
        }}
      />

      {/* 2. Framer-motion floating frame container keeping the core physical center matched */}
      <motion.div
        ref={containerRef}
        className="relative w-full h-full z-20 flex items-center justify-center"
        animate={{
          y: [0, -7, 0],
        }}
        transition={{
          y: { duration: 4.2, ease: "easeInOut", repeat: Infinity }
        }}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full pointer-events-none drop-shadow-[0_12px_22px_rgba(0,0,0,0.88)]"
          style={{ width: '100%', height: '100%' }}
        />
      </motion.div>
    </div>
  );
}

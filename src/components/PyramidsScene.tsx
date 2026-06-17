import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export default function PyramidsScene() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // Create scene, camera, renderer with transparency and antialiasing
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.z = 25;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting setup
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.12);
    scene.add(ambientLight);

    // Main sharp light source from top-left creating high contrast facets
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.0);
    keyLight.position.set(-15, 20, 15);
    scene.add(keyLight);

    // Warm orange point light from the bottom simulating the fiery orange floor ambiance
    const pointLight = new THREE.PointLight(0xff5a00, 15, 45);
    pointLight.position.set(5, -14, 8);
    scene.add(pointLight);

    // Secondary subtle teal/cyber rim light to add specular depth to the pyramids
    const fillLight = new THREE.DirectionalLight(0x40fffc, 0.5);
    fillLight.position.set(15, 12, -10);
    scene.add(fillLight);

    // geometry: Cone with 3 radial segments produces a perfect triangular pyramid (tetrahedron)
    const geometry = new THREE.ConeGeometry(0.9, 1.5, 3);
    
    // Helper to configure flat-shaded low-poly materials mimicking the reference image
    const createMaterial = (color: string, roughness = 0.3, metalness = 0.2) => {
      return new THREE.MeshStandardMaterial({
        color: new THREE.Color(color),
        roughness: roughness,
        metalness: metalness,
        flatShading: true,
      });
    };

    // Color definitions corresponding to the reference image pyramids
    const materials = {
      orange: createMaterial('#ff5a00', 0.2, 0.15),
      peach: createMaterial('#f9bf9f', 0.3, 0.1),
      darkGrey: createMaterial('#1f1f1f', 0.4, 0.4),
      grey: createMaterial('#777777', 0.35, 0.3),
      white: createMaterial('#ffffff', 0.25, 0.2),
    };

    const materialKeys = Object.keys(materials) as (keyof typeof materials)[];

    // Instantiate and pool the particle objects
    const particleCount = 20;
    const particles: {
      mesh: THREE.Mesh;
      speedY: number;
      rotSpeedX: number;
      rotSpeedY: number;
      rotSpeedZ: number;
      initialX: number;
      amplitude: number;
      frequency: number;
      timeOffset: number;
    }[] = [];

    for (let i = 0; i < particleCount; i++) {
      const matKey = materialKeys[Math.floor(Math.random() * materialKeys.length)];
      const mesh = new THREE.Mesh(geometry, materials[matKey]);
      
      // Random scaling for distinct sizes
      const scale = 0.6 + Math.random() * 2.4;
      mesh.scale.set(scale, scale, scale);

      // Distribute from bottom upwards mimicking drift
      const x = (Math.random() - 0.5) * 42;
      const y = (Math.random() - 0.8) * 32; // Offset lower towards the bottom
      const z = (Math.random() - 0.5) * 16; // Depth positioning
      mesh.position.set(x, y, z);

      // Random starting rotation angles
      mesh.rotation.set(
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI
      );

      scene.add(mesh);

      particles.push({
        mesh,
        speedY: 0.03 + Math.random() * 0.06,
        rotSpeedX: (Math.random() - 0.5) * 0.022,
        rotSpeedY: (Math.random() - 0.5) * 0.022,
        rotSpeedZ: (Math.random() - 0.5) * 0.022,
        initialX: x,
        amplitude: 0.8 + Math.random() * 2.2,
        frequency: 0.4 + Math.random() * 1.2,
        timeOffset: Math.random() * 100,
      });
    }

    // Tick loops
    let animationFrameId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      particles.forEach((p) => {
        // Move upward
        p.mesh.position.y += p.speedY;

        // Gentle lateral drift using sine oscillations
        p.mesh.position.x = p.initialX + Math.sin(elapsedTime * p.frequency + p.timeOffset) * p.amplitude;

        // Apply 3D rotation
        p.mesh.rotation.x += p.rotSpeedX;
        p.mesh.rotation.y += p.rotSpeedY;
        p.mesh.rotation.z += p.rotSpeedZ;

        // Recycle particles when they exit the top border (approx y = 17)
        if (p.mesh.position.y > 17) {
          p.mesh.position.y = -17; // Re-emerge below footer
          p.mesh.position.x = (Math.random() - 0.5) * 42;
          p.initialX = p.mesh.position.x;
          
          // Re-roll material and size to enhance look of continuous variety
          const matKey = materialKeys[Math.floor(Math.random() * materialKeys.length)];
          p.mesh.material = materials[matKey];
          const scale = 0.6 + Math.random() * 2.4;
          p.mesh.scale.set(scale, scale, scale);
        }
      });

      renderer.render(scene, camera);
    };

    animate();

    // Auto update size based on container resize
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width: w, height: h } = entry.contentRect;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
    });
    resizeObserver.observe(container);

    // Cleanup resources to prevent leaks
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      geometry.dispose();
      Object.values(materials).forEach((mat) => mat.dispose());
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="absolute inset-0 w-full h-full pointer-events-none z-0 overflow-hidden" 
      style={{ mixBlendMode: 'screen' }}
    />
  );
}

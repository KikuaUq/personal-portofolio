import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ParticleBackground = () => {
  const containerRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const rendererRef = useRef(null);
  const particlesRef = useRef(null);
  const animationRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const lastFrameTimeRef = useRef(0);
  const targetFPSRef = useRef(60);

  useEffect(() => {
    if (!containerRef.current) return;

    // Detect device performance
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const isLowEnd = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;

    // Adjust particle count based on device
    let particlesCount = 800; // Default for good devices
    if (isMobile) particlesCount = 400;
    if (isLowEnd) particlesCount = 300;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 30;
    cameraRef.current = camera;

    // Renderer setup - optimized for performance
    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobile, // Disable antialiasing on mobile
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Create particles
    const particlesGeometry = new THREE.BufferGeometry();

    const posArray = new Float32Array(particlesCount * 3);
    const colorArray = new Float32Array(particlesCount * 3);

    // Create gradient colors
    const colors = [
      new THREE.Color('#6366f1'), // Primary
      new THREE.Color('#8b5cf6'), // Secondary
      new THREE.Color('#06b6d4'), // Accent
    ];

    for (let i = 0; i < particlesCount * 3; i += 3) {
      // Position
      posArray[i] = (Math.random() - 0.5) * 80;
      posArray[i + 1] = (Math.random() - 0.5) * 80;
      posArray[i + 2] = (Math.random() - 0.5) * 80;

      // Color
      const color = colors[Math.floor(Math.random() * colors.length)];
      colorArray[i] = color.r;
      colorArray[i + 1] = color.g;
      colorArray[i + 2] = color.b;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colorArray, 3));

    // Create particle material - optimized
    const particlesMaterial = new THREE.PointsMaterial({
      size: isMobile ? 0.2 : 0.15,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });

    // Create particle system
    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);
    particlesRef.current = particlesMesh;

    // Only add connecting lines on high-end devices
    let lines = null;
    if (!isMobile && !isLowEnd) {
      const lineMaterial = new THREE.LineBasicMaterial({
        color: 0x6366f1,
        transparent: true,
        opacity: 0.05,
        blending: THREE.AdditiveBlending,
      });

      const lineGeometry = new THREE.BufferGeometry();
      const linePositions = new Float32Array(Math.min(particlesCount * 6, 5000)); // Limit line positions
      lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));

      lines = new THREE.LineSegments(lineGeometry, lineMaterial);
      scene.add(lines);
    }

    // Mouse movement effect - throttled
    let mouseTimeout = null;
    const handleMouseMove = (event) => {
      if (mouseTimeout) return;
      mouseTimeout = setTimeout(() => {
        mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
        mouseTimeout = null;
      }, 16); // Throttle to ~60fps
    };

    // Handle resize
    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    // Animation loop with frame rate limiting
    const animate = (currentTime) => {
      animationRef.current = requestAnimationFrame(animate);

      // Frame rate limiting
      const deltaTime = currentTime - lastFrameTimeRef.current;
      const targetFrameTime = 1000 / targetFPSRef.current;

      if (deltaTime < targetFrameTime) {
        return;
      }

      lastFrameTimeRef.current = currentTime - (deltaTime % targetFrameTime);

      // Rotate particles slowly
      if (particlesRef.current) {
        particlesRef.current.rotation.x += 0.0002;
        particlesRef.current.rotation.y += 0.0003;
      }

      // Mouse interaction - smoother
      camera.position.x += (mouseRef.current.x * 3 - camera.position.x) * 0.01;
      camera.position.y += (mouseRef.current.y * 3 - camera.position.y) * 0.01;
      camera.lookAt(scene.position);

      // Update connecting lines only on high-end devices
      if (lines && !isMobile && !isLowEnd) {
        const positions = particlesGeometry.attributes.position.array;
        const linePositions = lines.geometry.attributes.position.array;
        let lineIndex = 0;
        const maxLines = 500; // Limit number of lines
        let lineCount = 0;

        for (let i = 0; i < particlesCount && lineCount < maxLines; i++) {
          for (let j = i + 1; j < particlesCount && lineCount < maxLines; j++) {
            const dx = positions[i * 3] - positions[j * 3];
            const dy = positions[i * 3 + 1] - positions[j * 3 + 1];
            const dz = positions[i * 3 + 2] - positions[j * 3 + 2];
            const distanceSquared = dx * dx + dy * dy + dz * dz;

            // Use squared distance to avoid sqrt
            if (distanceSquared < 9 && lineIndex < linePositions.length - 6) {
              linePositions[lineIndex++] = positions[i * 3];
              linePositions[lineIndex++] = positions[i * 3 + 1];
              linePositions[lineIndex++] = positions[i * 3 + 2];
              linePositions[lineIndex++] = positions[j * 3];
              linePositions[lineIndex++] = positions[j * 3 + 1];
              linePositions[lineIndex++] = positions[j * 3 + 2];
              lineCount++;
            }
          }
        }

        lines.geometry.setDrawRange(0, lineIndex / 3);
        lines.geometry.attributes.position.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    // Start animation
    lastFrameTimeRef.current = performance.now();
    animate(performance.now());

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);

      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }

      if (mouseTimeout) {
        clearTimeout(mouseTimeout);
      }

      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }

      renderer.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      if (lines) {
        lines.geometry.dispose();
        lines.material.dispose();
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 -z-10"
      style={{ background: 'linear-gradient(to bottom, #0f172a, #020617)' }}
    />
  );
};

export default ParticleBackground;
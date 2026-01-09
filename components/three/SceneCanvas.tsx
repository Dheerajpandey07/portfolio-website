"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { MotionConfig, motion } from "framer-motion";

export function SceneCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#020617");

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 6.4);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));

    containerRef.current.appendChild(renderer.domElement);

    const geometry = new THREE.SphereGeometry(1.2, 64, 64);
    const material = new THREE.MeshStandardMaterial({
      color: "#22d3ee",
      metalness: 0.85,
      roughness: 0.1,
      emissive: "#0ea5e9",
      emissiveIntensity: 0.6
    });
    const sphere = new THREE.Mesh(geometry, material);
    scene.add(sphere);

    const wireGeometry = new THREE.IcosahedronGeometry(1.4, 1);
    const wireMaterial = new THREE.MeshStandardMaterial({
      color: "#0f172a",
      wireframe: true,
      metalness: 0.7,
      roughness: 0.6
    });
    const wireframe = new THREE.Mesh(wireGeometry, wireMaterial);
    wireframe.scale.set(1.6, 1.6, 1.6);
    scene.add(wireframe);

    const light1 = new THREE.PointLight("#22d3ee", 2.2);
    light1.position.set(0, 0, 4);
    scene.add(light1);

    const light2 = new THREE.PointLight("#1d4ed8", 0.7);
    light2.position.set(-4, -4, -4);
    scene.add(light2);

    const ambient = new THREE.AmbientLight("#ffffff", 0.4);
    scene.add(ambient);

    let frameId: number;
    const animate = () => {
      frameId = requestAnimationFrame(animate);
      sphere.rotation.y += 0.005;
      wireframe.rotation.y -= 0.004;
      wireframe.rotation.x += 0.002;
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      const newWidth = containerRef.current.clientWidth;
      const newHeight = containerRef.current.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      geometry.dispose();
      material.dispose();
      wireGeometry.dispose();
      wireMaterial.dispose();
      if (containerRef.current?.contains(renderer.domElement)) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <MotionConfig transition={{ type: "spring", stiffness: 80, damping: 18 }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        whileInView={{ opacity: 1, scale: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        className="relative aspect-square w-full max-w-[420px] rounded-[2rem] border border-cyan-500/40 bg-slate-950/40 shadow-neon-cyan overflow-hidden"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.24),transparent_60%)]" />
        <div ref={containerRef} className="relative h-full w-full" />
      </motion.div>
    </MotionConfig>
  );
}


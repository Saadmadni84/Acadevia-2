"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, Sphere } from "@react-three/drei";
import { useRef, useMemo } from "react";
import * as THREE from "three";

function Planet({ position, size, color, speed, orbitRadius, onClick }) {
  const meshRef = useRef();
  const angle = useRef(Math.random() * Math.PI * 2);

  useFrame((state, delta) => {
    angle.current += speed * delta;
    meshRef.current.position.x = Math.cos(angle.current) * orbitRadius;
    meshRef.current.position.z = Math.sin(angle.current) * orbitRadius;
    meshRef.current.rotation.y += delta * 0.5;
  });

  return (
    <mesh ref={meshRef} position={position} onClick={onClick}>
      <sphereGeometry args={[size, 32, 32]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}

function Sun() {
  const meshRef = useRef();

  useFrame((state, delta) => {
    meshRef.current.rotation.y += delta * 0.1;
  });

  return (
    <mesh ref={meshRef}>
      <sphereGeometry args={[2, 32, 32]} />
      <meshBasicMaterial color="#FDB813" />
      <pointLight intensity={2} distance={100} color="#FDB813" />
    </mesh>
  );
}

export default function SolarSystem({ interactive = false }) {
  const handlePlanetClick = () => {
    if (interactive) {
      // Add some visual feedback
      console.log("Planet clicked!");
    }
  };

  const planets = useMemo(
    () => [
      { size: 0.3, color: "#87CEEB", speed: 1, orbitRadius: 4 },
      { size: 0.5, color: "#DDA0DD", speed: 0.8, orbitRadius: 6 },
      { size: 0.6, color: "#4169E1", speed: 0.6, orbitRadius: 8 },
      { size: 0.4, color: "#DC143C", speed: 0.5, orbitRadius: 10 },
      { size: 1, color: "#DAA520", speed: 0.3, orbitRadius: 14 },
      { size: 0.9, color: "#F0E68C", speed: 0.2, orbitRadius: 18 },
    ],
    []
  );

  return (
    <Canvas camera={{ position: [0, 10, 20], fov: 60 }}>
      <ambientLight intensity={0.1} />
      <Stars
        radius={300}
        depth={60}
        count={5000}
        factor={4}
        saturation={0}
        fade
      />

      <Sun />

      {planets.map((planet, index) => (
        <Planet
          key={index}
          position={[planet.orbitRadius, 0, 0]}
          size={planet.size}
          color={planet.color}
          speed={planet.speed}
          orbitRadius={planet.orbitRadius}
          onClick={handlePlanetClick}
        />
      ))}

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        maxPolarAngle={Math.PI / 2}
      />
    </Canvas>
  );
}

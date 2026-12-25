import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, RoundedBox, MeshDistortMaterial, Sparkles, ContactShadows } from "@react-three/drei";
import * as THREE from "three";

/* Draws a fake Material-style app UI onto a canvas used as the phone screen. */
function useScreenTexture() {
  return useMemo(() => {
    const w = 540;
    const h = 1140;
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const g = c.getContext("2d");

    const bg = g.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#0b1b2b");
    bg.addColorStop(0.55, "#0f2a2a");
    bg.addColorStop(1, "#0a1a14");
    g.fillStyle = bg;
    g.fillRect(0, 0, w, h);

    // glow blobs
    const blob = (x, y, r, col) => {
      const rg = g.createRadialGradient(x, y, 0, x, y, r);
      rg.addColorStop(0, col);
      rg.addColorStop(1, "transparent");
      g.fillStyle = rg;
      g.fillRect(0, 0, w, h);
    };
    blob(420, 220, 260, "rgba(61,220,132,0.35)");
    blob(80, 800, 280, "rgba(99,102,241,0.30)");

    const rr = (x, y, ww, hh, r, fill) => {
      g.beginPath();
      g.roundRect(x, y, ww, hh, r);
      g.fillStyle = fill;
      g.fill();
    };

    // status bar
    g.fillStyle = "#fff";
    g.font = "600 24px Inter, sans-serif";
    g.fillText("9:41", 36, 52);
    rr(440, 34, 60, 22, 6, "rgba(255,255,255,.85)");

    // header
    g.fillStyle = "rgba(255,255,255,.6)";
    g.font = "500 26px Inter, sans-serif";
    g.fillText("Good morning,", 36, 130);
    g.fillStyle = "#fff";
    g.font = "700 46px 'Space Grotesk', Inter, sans-serif";
    g.fillText("Today's Activity", 36, 184);

    // big ring card
    rr(30, 220, 480, 300, 36, "rgba(255,255,255,.08)");
    g.lineWidth = 22;
    g.lineCap = "round";
    g.strokeStyle = "rgba(255,255,255,.12)";
    g.beginPath();
    g.arc(170, 370, 78, 0, Math.PI * 2);
    g.stroke();
    const rg = g.createLinearGradient(90, 290, 250, 450);
    rg.addColorStop(0, "#3ddc84");
    rg.addColorStop(1, "#22d3ee");
    g.strokeStyle = rg;
    g.beginPath();
    g.arc(170, 370, 78, -Math.PI / 2, Math.PI * 1.15);
    g.stroke();
    g.fillStyle = "#fff";
    g.textAlign = "center";
    g.font = "700 40px 'Space Grotesk', Inter, sans-serif";
    g.fillText("82%", 170, 384);
    g.textAlign = "left";
    g.fillStyle = "rgba(255,255,255,.6)";
    g.font = "500 24px Inter, sans-serif";
    g.fillText("Steps", 320, 330);
    g.fillText("Calories", 320, 400);
    g.fillText("Active", 320, 470);
    g.fillStyle = "#fff";
    g.font = "700 28px Inter, sans-serif";
    g.fillText("8,214", 410, 330);
    g.fillText("540", 410, 400);
    g.fillText("62m", 410, 470);

    // bar chart card
    rr(30, 548, 480, 220, 36, "rgba(255,255,255,.08)");
    const bars = [0.4, 0.7, 0.5, 0.9, 0.65, 1, 0.55];
    bars.forEach((v, i) => {
      const bh = 120 * v;
      const x = 66 + i * 62;
      const gr = g.createLinearGradient(0, 730 - bh, 0, 730);
      gr.addColorStop(0, i === 5 ? "#3ddc84" : "#6366f1");
      gr.addColorStop(1, i === 5 ? "#0ea5a4" : "#312e81");
      rr(x, 730 - bh, 36, bh, 12, gr);
    });

    // list items
    [["Morning Run", "#3ddc84"], ["Yoga Flow", "#a78bfa"]].forEach(([t, col], i) => {
      const y = 796 + i * 100;
      rr(30, y, 480, 84, 28, "rgba(255,255,255,.07)");
      rr(50, y + 16, 52, 52, 18, col);
      g.fillStyle = "#fff";
      g.font = "600 26px Inter, sans-serif";
      g.fillText(t, 122, y + 42);
      g.fillStyle = "rgba(255,255,255,.5)";
      g.font = "500 20px Inter, sans-serif";
      g.fillText("Completed", 122, y + 68);
    });

    // bottom nav
    rr(30, 1020, 480, 92, 46, "rgba(255,255,255,.1)");
    [90, 205, 335, 450].forEach((x, i) => {
      g.beginPath();
      g.arc(x, 1066, i === 0 ? 24 : 14, 0, Math.PI * 2);
      g.fillStyle = i === 0 ? "#3ddc84" : "rgba(255,255,255,.4)";
      g.fill();
    });

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, []);
}

function Phone() {
  const group = useRef();
  const screen = useScreenTexture();

  useFrame((state) => {
    const { x, y } = state.pointer;
    const t = state.clock.elapsedTime;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, -0.45 + x * 0.5 + Math.sin(t * 0.5) * 0.08, 0.06);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, 0.08 - y * 0.25, 0.06);
  });

  return (
    <group ref={group} rotation={[0.08, -0.45, 0.05]}>
      {/* body */}
      <RoundedBox args={[1.5, 3.05, 0.16]} radius={0.2} smoothness={6}>
        <meshStandardMaterial color="#10161d" metalness={0.9} roughness={0.25} />
      </RoundedBox>
      {/* bezel glow */}
      <RoundedBox args={[1.56, 3.11, 0.12]} radius={0.22} smoothness={6} position={[0, 0, -0.02]}>
        <meshStandardMaterial color="#3ddc84" emissive="#3ddc84" emissiveIntensity={0.35} metalness={0.8} roughness={0.3} />
      </RoundedBox>
      {/* screen */}
      <mesh position={[0, 0, 0.085]}>
        <planeGeometry args={[1.38, 2.92]} />
        <meshBasicMaterial map={screen} toneMapped={false} />
      </mesh>
      {/* punch-hole camera */}
      <mesh position={[0, 1.36, 0.09]}>
        <circleGeometry args={[0.035, 24]} />
        <meshBasicMaterial color="#000" />
      </mesh>
    </group>
  );
}

function AppCube({ position, color, speed = 1, size = 0.38 }) {
  const ref = useRef();
  useFrame((_, d) => {
    ref.current.rotation.x += d * 0.5 * speed;
    ref.current.rotation.y += d * 0.7 * speed;
  });
  return (
    <Float speed={2 * speed} rotationIntensity={0.6} floatIntensity={1.4}>
      <group position={position}>
        <RoundedBox ref={ref} args={[size, size, size]} radius={0.09} smoothness={5}>
          <meshStandardMaterial color={color} metalness={0.4} roughness={0.2} emissive={color} emissiveIntensity={0.25} />
        </RoundedBox>
      </group>
    </Float>
  );
}

function Blob({ position, color, scale = 0.45 }) {
  return (
    <Float speed={1.5} floatIntensity={2}>
      <mesh position={position} scale={scale}>
        <icosahedronGeometry args={[1, 4]} />
        <MeshDistortMaterial color={color} distort={0.45} speed={2.2} roughness={0.1} metalness={0.6} />
      </mesh>
    </Float>
  );
}

function Ring() {
  const ref = useRef();
  useFrame((_, d) => {
    ref.current.rotation.z += d * 0.25;
    ref.current.rotation.x += d * 0.1;
  });
  return (
    <mesh ref={ref} position={[0, 0, -0.3]} rotation={[1.1, 0.2, 0]}>
      <torusGeometry args={[2.05, 0.012, 16, 160]} />
      <meshBasicMaterial color="#3ddc84" transparent opacity={0.55} />
    </mesh>
  );
}

export default function Phone3D() {
  const wrap = useRef(null);
  const [visible, setVisible] = useState(true);

  // stop rendering WebGL when the hero is scrolled out of view
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0 });
    io.observe(wrap.current);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} style={{ width: "100%", height: "100%" }}>
    <Canvas
      frameloop={visible ? "always" : "never"}
      camera={{ position: [0, 0, 7.4], fov: 40 }}
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 5, 5]} intensity={2.2} color="#ffffff" />
      <pointLight position={[-4, -1, 3]} intensity={30} color="#6366f1" />
      <pointLight position={[3, -3, 2]} intensity={25} color="#3ddc84" />

      <Float speed={1.6} rotationIntensity={0.15} floatIntensity={0.6}>
        <Phone />
      </Float>
      <Ring />

      <AppCube position={[-1.7, 1.2, 0.8]} color="#3ddc84" speed={1} />
      <AppCube position={[1.8, 0.8, 0.9]} color="#6366f1" speed={1.2} size={0.32} />
      <AppCube position={[-1.6, -1.3, 0.6]} color="#22d3ee" speed={0.8} size={0.3} />
      <AppCube position={[1.7, -1.4, 0.7]} color="#f59e0b" speed={1.1} size={0.36} />
      <Blob position={[1.3, 1.9, -0.6]} color="#8b5cf6" scale={0.38} />
      <Blob position={[-1.8, -0.1, -0.8]} color="#14b8a6" scale={0.3} />

      <Sparkles count={30} scale={[7, 6, 4]} size={3} speed={0.4} color="#9ff3c6" />
      <ContactShadows position={[0, -2.2, 0]} opacity={0.4} scale={7} blur={2.8} far={4} color="#000" />
    </Canvas>
    </div>
  );
}

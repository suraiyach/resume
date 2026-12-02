import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface Studio3DShowcaseProps {
  onInspectCisco?: () => void;
}

const RIM_VERTEX_SHADER = `
  varying vec3 vNormal;
  varying vec3 vViewPosition;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vViewPosition = -mvPosition.xyz;
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const RIM_FRAGMENT_SHADER = `
  uniform vec3 uBaseColor;
  uniform vec3 uRimWarm;
  uniform vec3 uRimCool;
  uniform vec3 uLightDirWarm;
  uniform vec3 uLightDirCool;
  varying vec3 vNormal;
  varying vec3 vViewPosition;

  void main() {
    vec3 normal = normalize(vNormal);
    vec3 viewDir = normalize(vViewPosition);

    // Smooth Fresnel edge glow
    float fresnel = pow(1.0 - max(dot(normal, viewDir), 0.0), 3.1);

    // Directional rim weights for warm coral-peach vs cool slate-steel arcs
    float warmMask = smoothstep(-0.2, 0.85, dot(normal, normalize(uLightDirWarm)));
    float coolMask = smoothstep(-0.1, 0.85, dot(normal, normalize(uLightDirCool)));

    // Specular glossy hotspot
    vec3 halfVec = normalize(normalize(uLightDirWarm) + viewDir);
    float spec = pow(max(dot(normal, halfVec), 0.0), 42.0) * 0.45;

    vec3 color = uBaseColor;
    color += uRimWarm * fresnel * warmMask * 1.45;
    color += uRimCool * fresnel * coolMask * 0.65;
    color += uRimWarm * spec;

    gl_FragColor = vec4(color, 1.0);
  }
`;

export const Studio3DShowcase: React.FC<Studio3DShowcaseProps> = ({ onInspectCisco }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasMountRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 4, ry: -6 });

  useEffect(() => {
    const mount = canvasMountRef.current;
    if (!mount) return;

    const testCanvas = document.createElement("canvas");
    const gl = testCanvas.getContext("webgl") || testCanvas.getContext("experimental-webgl");
    if (!gl) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      mount.clientWidth / Math.max(mount.clientHeight, 1),
      0.1,
      100
    );
    camera.position.z = 10.5;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mount.appendChild(renderer.domElement);

    const makeOrbMaterial = (warmHex: number, coolHex: number, warmDir: THREE.Vector3) =>
      new THREE.ShaderMaterial({
        uniforms: {
          uBaseColor: { value: new THREE.Color(0x090b10) },
          uRimWarm: { value: new THREE.Color(warmHex) },
          uRimCool: { value: new THREE.Color(coolHex) },
          uLightDirWarm: { value: warmDir },
          uLightDirCool: { value: new THREE.Vector3(0.7, 0.55, 0.35) },
        },
        vertexShader: RIM_VERTEX_SHADER,
        fragmentShader: RIM_FRAGMENT_SHADER,
      });

    const sphereGeo = new THREE.SphereGeometry(1, 64, 64);

    // 1. Large Top-Right Foreground Orb (signature warm coral-peach rim)
    const orb1 = new THREE.Mesh(
      sphereGeo,
      makeOrbMaterial(0xff6b45, 0x3b6e8c, new THREE.Vector3(-0.65, -0.75, 0.28))
    );
    orb1.scale.setScalar(2.65);
    orb1.position.set(3.4, 3.35, 1.5);
    scene.add(orb1);

    // 2. Left Framing Orb (blush coral + rose glow behind tablet left edge)
    const orb2 = new THREE.Mesh(
      sphereGeo,
      makeOrbMaterial(0xff7f66, 0x2f4d63, new THREE.Vector3(0.8, 0.25, 0.35))
    );
    orb2.scale.setScalar(1.85);
    orb2.position.set(-4.6, -0.2, 0.4);
    scene.add(orb2);

    // 3. Bottom Depth Orb (warm amber-rose lower reflection)
    const orb3 = new THREE.Mesh(
      sphereGeo,
      makeOrbMaterial(0xf58268, 0xd98ca8, new THREE.Vector3(0.25, 0.85, 0.3))
    );
    orb3.scale.setScalar(2.9);
    orb3.position.set(0.3, -4.35, 0.9);
    scene.add(orb3);

    // 4. Far Ambient Orb Top-Left
    const orb4 = new THREE.Mesh(
      sphereGeo,
      makeOrbMaterial(0xe4a4bd, 0x2d4059, new THREE.Vector3(0.6, -0.6, 0.4))
    );
    orb4.scale.setScalar(1.1);
    orb4.position.set(-3.4, 2.7, -1.8);
    scene.add(orb4);

    let mouseX = 0;
    let mouseY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseX = x;
      mouseY = y;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      orb1.position.y = 3.35 + Math.sin(t * 0.7) * 0.22 + mouseY * 0.35;
      orb1.position.x = 3.4 + Math.cos(t * 0.5) * 0.16 + mouseX * 0.4;

      orb2.position.y = -0.2 + Math.cos(t * 0.8) * 0.2 - mouseY * 0.25;
      orb2.position.x = -4.6 + Math.sin(t * 0.6) * 0.15 + mouseX * 0.3;

      orb3.position.y = -4.35 + Math.sin(t * 0.55 + 1.2) * 0.18 + mouseY * 0.3;
      orb3.position.x = 0.3 + Math.cos(t * 0.45) * 0.22 - mouseX * 0.3;

      orb4.position.y = 2.7 + Math.sin(t * 0.9 + 2.0) * 0.15;
      orb4.position.x = -3.4 + Math.cos(t * 0.65) * 0.15;

      camera.position.x += (mouseX * 0.45 - camera.position.x) * 0.04;
      camera.position.y += (mouseY * 0.3 - camera.position.y) * 0.04;
      camera.lookAt(0, 0, 0);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!mount) return;
      const width = mount.clientWidth;
      const height = Math.max(mount.clientHeight, 1);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      if (renderer.domElement && mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
      renderer.dispose();
      sphereGeo.dispose();
    };
  }, []);

  const handleTabletMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({
      rx: 4 - ny * 7,
      ry: -5 + nx * 9,
    });
  };

  const resetTabletTilt = () => {
    setTilt({ rx: 4, ry: -5 });
  };

  return (
    <section
      className="studio-3d-section"
      id="studio-3d"
      ref={sectionRef}
      onMouseMove={handleTabletMove}
      onMouseLeave={resetTabletTilt}
    >
      {/* Interactive Three.js 3D Rim-Lit Obsidian Spheres Backdrop */}
      <div className="studio-3d-canvas" ref={canvasMountRef} aria-hidden="true" />

      <div className="studio-3d-header">
        <span className="studio-3d-eyebrow">00 / INTERACTIVE 3D STUDIO</span>
        <p className="studio-3d-caption">Move your cursor to orbit the 3D scene &amp; tilt the showcase</p>
      </div>

      {/* Tilted 3D Floating Glass Tablet / Browser Showcase */}
      <div className="studio-3d-stage">
        <div
          className="studio-3d-tablet"
          style={{
            transform: `perspective(1400px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          }}
        >
          {/* Browser Chrome Bar */}
          <div className="studio-tablet-bar">
            <div className="studio-tablet-dots">
              <span className="dot-red" />
              <span className="dot-amber" />
              <span className="dot-green" />
            </div>
            <div className="studio-tablet-url">suraiyach.dev — interactive workspace</div>
            <div className="studio-tablet-nav">
              <a href="#projects">Work</a>
              <a href="#certificates">Cisco</a>
              <a href="#skills">Stack</a>
              <a href="#contact">Contact</a>
            </div>
          </div>

          {/* Inner Showcase Content (DarkFeather-inspired editorial grid) */}
          <div className="studio-tablet-body">
            <div className="studio-hero-grid">
              <div className="studio-left-col">
                <p className="studio-micro-copy">
                  Building resilient systems, AI tools &amp; intuitive software
                </p>
                <a href="#projects" className="studio-arrow-corner" aria-label="Scroll to projects">
                  ↘
                </a>
              </div>

              <div className="studio-center-title">
                <h3>
                  Design.
                  <br />
                  Development.
                  <br />
                  <span>Security.</span>
                </h3>
              </div>

              {/* Embedded Mini Glowing 3D Orb Card matching the Pinterest screen design */}
              <div className="studio-orb-preview" aria-hidden="true">
                <div className="mini-orb mini-orb-1" />
                <div className="mini-orb mini-orb-2" />
                <div className="mini-orb mini-orb-3" />
              </div>
            </div>

            {/* Bottom Featured Case Studies & Credentials Strip */}
            <div className="studio-case-strip">
              <span className="studio-case-index">1—3</span>
              <div className="studio-case-row">
                <a href="#projects" className="studio-case-tile">
                  <span className="tile-tag">FULL STACK · FINTECH</span>
                  <strong>Krypton Terminal</strong>
                </a>
                <button
                  type="button"
                  className="studio-case-tile"
                  onClick={onInspectCisco}
                >
                  <span className="tile-tag">CISCO NETACAD</span>
                  <strong>Ethical Hacker Cert ↗</strong>
                </button>
                <a href="#projects" className="studio-case-tile">
                  <span className="tile-tag">AI FORENSICS</span>
                  <strong>Zero-Trust Security Mesh</strong>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

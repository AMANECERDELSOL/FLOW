import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface WelcomeSceneProps {
  onEnter: () => void;
}

export default function WelcomeScene({ onEnter }: WelcomeSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    orchid: THREE.Group;
    particles: THREE.Points;
    lights: THREE.PointLight[];
    mouseX: number;
    mouseY: number;
  } | null>(null);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);
    scene.fog = new THREE.Fog(0x0a0a0a, 8, 15);

    const camera = new THREE.PerspectiveCamera(
      60,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 7;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    containerRef.current.appendChild(renderer.domElement);

    const orchidGroup = new THREE.Group();

    const createPetal = (index: number, total: number) => {
      const petalShape = new THREE.Shape();
      petalShape.moveTo(0, 0);
      petalShape.bezierCurveTo(0.4, 0.2, 0.6, 0.6, 0.8, 1);
      petalShape.bezierCurveTo(0.5, 0.9, 0.3, 0.7, 0, 0.5);
      petalShape.bezierCurveTo(-0.3, 0.7, -0.5, 0.9, -0.8, 1);
      petalShape.bezierCurveTo(-0.6, 0.6, -0.4, 0.2, 0, 0);

      const extrudeSettings = {
        steps: 2,
        depth: 0.15,
        bevelEnabled: true,
        bevelThickness: 0.05,
        bevelSize: 0.05,
        bevelSegments: 5,
      };

      const petalGeometry = new THREE.ExtrudeGeometry(petalShape, extrudeSettings);

      const gradient = index / total;
      const color = new THREE.Color().setHSL(0.8 + gradient * 0.1, 0.8, 0.6);

      const petalMaterial = new THREE.MeshPhysicalMaterial({
        color: color,
        emissive: new THREE.Color(0x7e22ce),
        emissiveIntensity: 0.3,
        roughness: 0.2,
        metalness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        transmission: 0.1,
        thickness: 0.5,
      });

      const petal = new THREE.Mesh(petalGeometry, petalMaterial);
      petal.castShadow = true;
      petal.receiveShadow = true;

      const angle = (index / total) * Math.PI * 2;
      petal.position.x = Math.cos(angle) * 1.5;
      petal.position.y = Math.sin(angle) * 1.5;
      petal.position.z = Math.sin(angle * 2) * 0.2;

      petal.rotation.z = angle;
      petal.rotation.x = Math.PI / 6;

      return petal;
    };

    const petalCount = 8;
    for (let i = 0; i < petalCount; i++) {
      const petal = createPetal(i, petalCount);
      orchidGroup.add(petal);
    }

    const centerGeometry = new THREE.SphereGeometry(0.5, 32, 32);
    centerGeometry.scale(1, 1, 0.6);
    const centerMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xfbbf24,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.8,
      roughness: 0.1,
      metalness: 0.3,
      clearcoat: 1.0,
    });
    const center = new THREE.Mesh(centerGeometry, centerMaterial);
    center.castShadow = true;
    orchidGroup.add(center);

    const stamenCount = 12;
    for (let i = 0; i < stamenCount; i++) {
      const stamenGeometry = new THREE.CylinderGeometry(0.02, 0.02, 0.4, 8);
      const stamenMaterial = new THREE.MeshPhysicalMaterial({
        color: 0xfde047,
        emissive: 0xfbbf24,
        emissiveIntensity: 0.5,
      });
      const stamen = new THREE.Mesh(stamenGeometry, stamenMaterial);

      const angle = (i / stamenCount) * Math.PI * 2;
      stamen.position.x = Math.cos(angle) * 0.2;
      stamen.position.z = Math.sin(angle) * 0.2;
      stamen.position.y = 0.2;
      stamen.rotation.z = angle;
      stamen.rotation.x = Math.PI / 4;

      orchidGroup.add(stamen);
    }

    scene.add(orchidGroup);

    const particleCount = 300;
    const particlesGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 25;
      positions[i3 + 1] = (Math.random() - 0.5) * 25;
      positions[i3 + 2] = (Math.random() - 0.5) * 25;

      const colorChoice = Math.random();
      let particleColor;
      if (colorChoice < 0.5) {
        particleColor = new THREE.Color(0xfbbf24);
      } else {
        particleColor = new THREE.Color(0xd946ef);
      }

      colors[i3] = particleColor.r;
      colors[i3 + 1] = particleColor.g;
      colors[i3 + 2] = particleColor.b;

      sizes[i] = Math.random() * 0.1 + 0.05;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    particlesGeometry.setAttribute('size', new THREE.BufferAttribute(sizes, 1));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.08,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0xd946ef, 2, 15);
    pointLight1.position.set(5, 5, 5);
    pointLight1.castShadow = true;
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xfbbf24, 1.5, 15);
    pointLight2.position.set(-5, -3, 5);
    pointLight2.castShadow = true;
    scene.add(pointLight2);

    const pointLight3 = new THREE.PointLight(0x10b981, 1, 12);
    pointLight3.position.set(0, -5, 3);
    scene.add(pointLight3);

    const spotLight = new THREE.SpotLight(0xffffff, 1);
    spotLight.position.set(0, 8, 5);
    spotLight.angle = Math.PI / 6;
    spotLight.penumbra = 0.3;
    spotLight.castShadow = true;
    scene.add(spotLight);

    let mouseX = 0;
    let mouseY = 0;

    sceneRef.current = {
      scene,
      camera,
      renderer,
      orchid: orchidGroup,
      particles: particlesMesh,
      lights: [pointLight1, pointLight2, pointLight3],
      mouseX,
      mouseY,
    };

    const handleMouseMove = (event: MouseEvent) => {
      if (sceneRef.current) {
        sceneRef.current.mouseX = (event.clientX / window.innerWidth) * 2 - 1;
        sceneRef.current.mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      if (!sceneRef.current) return;

      const { orchid, particles, mouseX, mouseY, renderer, scene, camera, lights } = sceneRef.current;
      const time = Date.now() * 0.001;

      orchid.rotation.y += 0.003;
      orchid.rotation.x = Math.sin(time * 0.5) * 0.15 + mouseY * 0.1;
      orchid.rotation.z = Math.cos(time * 0.3) * 0.05 + mouseX * 0.05;

      orchid.children.forEach((child, index) => {
        if (index < petalCount) {
          const originalY = Math.sin((index / petalCount) * Math.PI * 2) * 1.5;
          child.position.y = originalY + Math.sin(time * 2 + index) * 0.08;
          child.rotation.x = Math.PI / 6 + Math.sin(time + index) * 0.1;
        }
      });

      const positions = particles.geometry.attributes.position.array as Float32Array;
      for (let i = 0; i < positions.length; i += 3) {
        const targetX = mouseX * 8;
        const targetY = mouseY * 8;

        positions[i] += (targetX - positions[i]) * 0.03;
        positions[i + 1] += (targetY - positions[i + 1]) * 0.03;
        positions[i + 2] += Math.sin(time + i * 0.1) * 0.02;

        if (Math.abs(positions[i]) > 15) positions[i] *= 0.95;
        if (Math.abs(positions[i + 1]) > 15) positions[i + 1] *= 0.95;
        if (Math.abs(positions[i + 2]) > 15) positions[i + 2] *= 0.95;
      }
      particles.geometry.attributes.position.needsUpdate = true;

      particles.rotation.y += 0.001;

      lights[0].position.x = Math.cos(time * 0.5) * 6;
      lights[0].position.y = Math.sin(time * 0.3) * 6;
      lights[1].position.x = Math.cos(time * 0.4 + Math.PI) * 5;
      lights[1].position.z = Math.sin(time * 0.6) * 4;

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!sceneRef.current) return;
      const { camera, renderer } = sceneRef.current;

      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);

      if (sceneRef.current) {
        sceneRef.current.renderer.dispose();
        containerRef.current?.removeChild(sceneRef.current.renderer.domElement);
      }
    };
  }, []);

  const handleEnter = () => {
    setIsExiting(true);
    setTimeout(() => {
      onEnter();
    }, 800);
  };

  return (
    <div
      ref={containerRef}
      className={`fixed inset-0 z-50 transition-opacity duration-800 ${
        isExiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <div className={`text-center space-y-8 transition-all duration-800 ${
          isExiting ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
        }`}>
          <h1 className="font-playfair text-6xl md:text-8xl text-white tracking-wide drop-shadow-2xl">
            Luka Natural Elegance
          </h1>
          <p className="font-montserrat text-xl md:text-2xl text-cream-light max-w-2xl mx-auto px-4 drop-shadow-lg">
            La elegancia es el reflejo de tu naturaleza. Bienvenida a Luka.
          </p>
          <button
            onClick={handleEnter}
            className="pointer-events-auto mt-8 px-10 py-5 bg-gradient-to-r from-emerald-vibrant to-emerald-600 text-white font-montserrat font-bold text-lg rounded-full hover:from-emerald-600 hover:to-emerald-700 transition-all duration-300 hover:scale-110 hover:shadow-2xl shadow-xl"
          >
            Descubrir la Colección
          </button>
        </div>
      </div>
    </div>
  );
}

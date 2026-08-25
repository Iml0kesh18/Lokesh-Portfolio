import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const palette = [
  new THREE.Color('#58b0ff'),
  new THREE.Color('#d17cff'),
  new THREE.Color('#56ffd0'),
  new THREE.Color('#7f8cff'),
];

/**
 * Shared 3D atmosphere for every page: layered depth stars, luminous orbital
 * geometry, an infinite-feeling grid, and pointer/scroll-reactive parallax.
 */
export default function ThreeBackground() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return undefined;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x040714, 0.028);

    const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 160);
    camera.position.set(0, 0.2, 10);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    mount.appendChild(renderer.domElement);

    const world = new THREE.Group();
    scene.add(world);

    const starTexture = makeCircleTexture();
    const particleLayers = [
      createStarLayer(1700, 22, 11, 0.14, 0.78, 0.8),
      createStarLayer(900, 14, 7, 0.24, 0.52, 1.4),
      createStarLayer(180, 8, 4, 0.42, 0.34, 2.2),
    ];
    particleLayers.forEach((layer) => {
      layer.material.map = starTexture;
      layer.material.needsUpdate = true;
      world.add(layer);
    });

    const centerOrb = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.38, 2),
      new THREE.MeshBasicMaterial({
        color: 0x6489ff,
        transparent: true,
        opacity: 0.075,
        wireframe: true,
      }),
    );
    centerOrb.position.set(0, 0.2, -1.5);
    world.add(centerOrb);

    const core = new THREE.Mesh(
      new THREE.SphereGeometry(0.92, 32, 32),
      new THREE.MeshPhongMaterial({
        color: 0x1d285e,
        emissive: 0x101b5b,
        emissiveIntensity: 1.2,
        transparent: true,
        opacity: 0.42,
        shininess: 120,
      }),
    );
    core.position.copy(centerOrb.position);
    world.add(core);

    const structure = new THREE.Group();
    structure.position.set(0, 0.2, -1.2);
    world.add(structure);

    const wireGeometry = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(3.3, 1));
    const wireframe = new THREE.LineSegments(
      wireGeometry,
      new THREE.LineBasicMaterial({ color: 0x5e7fff, transparent: true, opacity: 0.22 }),
    );
    structure.add(wireframe);

    const ringGeometry = new THREE.TorusGeometry(4.45, 0.018, 8, 180);
    const rings = [
      new THREE.Mesh(ringGeometry, new THREE.MeshBasicMaterial({ color: 0x58b0ff, transparent: true, opacity: 0.35 })),
      new THREE.Mesh(ringGeometry, new THREE.MeshBasicMaterial({ color: 0xd17cff, transparent: true, opacity: 0.24 })),
      new THREE.Mesh(ringGeometry, new THREE.MeshBasicMaterial({ color: 0x56ffd0, transparent: true, opacity: 0.2 })),
    ];
    rings[0].rotation.set(0.9, 0.2, 0.3);
    rings[1].rotation.set(1.9, -0.45, 0.7);
    rings[1].scale.set(0.76, 1, 1);
    rings[2].rotation.set(0.35, 1.1, -0.45);
    rings[2].scale.set(1.15, 1, 1);
    rings.forEach((ring) => structure.add(ring));

    const arcs = [
      createEnergyArc(5.2, 1.4, 0x58b0ff, 0.64),
      createEnergyArc(4.2, -1.9, 0xd17cff, 0.48),
      createEnergyArc(3.6, 2.3, 0x56ffd0, 0.42),
    ];
    arcs.forEach((arc) => structure.add(arc));

    const grid = new THREE.GridHelper(34, 34, 0x2c6aff, 0x111b45);
    grid.position.set(0, -5.35, -1.2);
    grid.material.transparent = true;
    grid.material.opacity = 0.17;
    world.add(grid);

    const shapes = createFloatingShapes(world);

    scene.add(new THREE.AmbientLight(0x7b8dff, 0.45));
    const keyLight = new THREE.DirectionalLight(0xffffff, 0.72);
    keyLight.position.set(4, 6, 8);
    scene.add(keyLight);
    const blueLight = new THREE.PointLight(0x58b0ff, 2.2, 32);
    blueLight.position.set(-6, 2, 5);
    scene.add(blueLight);
    const pinkLight = new THREE.PointLight(0xd17cff, 1.8, 30);
    pinkLight.position.set(6, -3, 2);
    scene.add(pinkLight);

    const pointerTarget = new THREE.Vector2(0, 0);
    const pointerCurrent = new THREE.Vector2(0, 0);
    let scrollTarget = 0;
    let scrollCurrent = 0;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const onPointerMove = (event) => {
      pointerTarget.x = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerTarget.y = (event.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      scrollTarget = window.scrollY / maxScroll;
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const clock = new THREE.Clock();
    let frame;
    const animate = () => {
      frame = requestAnimationFrame(animate);
      const time = clock.getElapsedTime();
      const motion = prefersReducedMotion ? 0.18 : 1;

      pointerCurrent.lerp(pointerTarget, 0.035);
      scrollCurrent += (scrollTarget - scrollCurrent) * 0.035;
      world.rotation.y += 0.0007 * motion;
      world.rotation.x = THREE.MathUtils.lerp(world.rotation.x, pointerCurrent.y * -0.035, 0.035);
      world.position.x = THREE.MathUtils.lerp(world.position.x, pointerCurrent.x * -0.24, 0.04);
      world.position.y = THREE.MathUtils.lerp(world.position.y, scrollCurrent * -0.75 + pointerCurrent.y * 0.12, 0.035);
      camera.position.x = THREE.MathUtils.lerp(camera.position.x, pointerCurrent.x * 0.42, 0.03);
      camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0.2 - pointerCurrent.y * 0.3, 0.03);
      camera.lookAt(0, 0, -1.2);

      particleLayers[0].rotation.y = time * 0.011 * motion;
      particleLayers[0].rotation.x = Math.sin(time * 0.08) * 0.04 * motion;
      particleLayers[1].rotation.y = -time * 0.018 * motion;
      particleLayers[1].rotation.z = Math.sin(time * 0.11) * 0.06 * motion;
      particleLayers[2].rotation.y = time * 0.034 * motion;

      centerOrb.rotation.x = time * 0.08 * motion;
      centerOrb.rotation.y = time * 0.12 * motion;
      core.scale.setScalar(1 + Math.sin(time * 1.4) * 0.035 * motion);
      structure.rotation.y = time * 0.025 * motion;
      structure.rotation.z = Math.sin(time * 0.16) * 0.035 * motion;
      rings[0].rotation.z += 0.0015 * motion;
      rings[1].rotation.x -= 0.001 * motion;
      rings[2].rotation.y += 0.0012 * motion;
      arcs.forEach((arc, index) => {
        arc.rotation.z += (0.0022 - index * 0.00045) * motion;
        arc.material.opacity = 0.22 + (Math.sin(time * 1.3 + index) + 1) * 0.1;
      });

      shapes.forEach((mesh) => {
        mesh.rotation.x += mesh.userData.rotation.x * motion;
        mesh.rotation.y += mesh.userData.rotation.y * motion;
        mesh.position.y = mesh.userData.baseY + Math.sin(time * mesh.userData.floatSpeed + mesh.userData.offset) * mesh.userData.floatAmount;
      });

      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.8));
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      mount.removeChild(renderer.domElement);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      starTexture.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas id="three-bg" ref={mountRef} aria-hidden="true" />;
}

function createStarLayer(count, radius, verticalSpread, size, opacity, depth) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  for (let index = 0; index < count; index += 1) {
    const i3 = index * 3;
    const angle = Math.random() * Math.PI * 2;
    const distance = Math.pow(Math.random(), depth) * radius + 1.8;
    const spiral = distance * 0.12;
    positions[i3] = Math.cos(angle + spiral) * distance + (Math.random() - 0.5) * 4;
    positions[i3 + 1] = (Math.random() - 0.5) * verticalSpread * (1.15 - distance / (radius + 2));
    positions[i3 + 2] = Math.sin(angle + spiral) * distance + (Math.random() - 0.5) * 4;

    const color = palette[Math.floor(Math.random() * palette.length)];
    colors[i3] = color.r;
    colors[i3 + 1] = color.g;
    colors[i3 + 2] = color.b;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  return new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      size,
      vertexColors: true,
      transparent: true,
      opacity,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true,
    }),
  );
}

function createFloatingShapes(world) {
  const geometries = [
    new THREE.IcosahedronGeometry(0.52, 1),
    new THREE.OctahedronGeometry(0.5, 1),
    new THREE.TorusGeometry(0.48, 0.1, 10, 42),
    new THREE.TetrahedronGeometry(0.52, 1),
  ];
  const materials = [
    new THREE.MeshPhongMaterial({ color: 0x58b0ff, emissive: 0x1d327a, emissiveIntensity: 1.2, transparent: true, opacity: 0.62, wireframe: true }),
    new THREE.MeshPhongMaterial({ color: 0xd17cff, emissive: 0x5c2e80, emissiveIntensity: 1.1, transparent: true, opacity: 0.62, wireframe: true }),
    new THREE.MeshPhongMaterial({ color: 0x56ffd0, emissive: 0x176b59, emissiveIntensity: 1.1, transparent: true, opacity: 0.62, wireframe: true }),
    new THREE.MeshPhongMaterial({ color: 0x7f8cff, emissive: 0x323b8c, emissiveIntensity: 1.1, transparent: true, opacity: 0.62, wireframe: true }),
  ];
  const shapes = [];

  for (let index = 0; index < 12; index += 1) {
    const mesh = new THREE.Mesh(geometries[index % geometries.length], materials[index % materials.length]);
    mesh.position.set((Math.random() - 0.5) * 18, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10 - 2);
    const scale = 0.55 + Math.random() * 0.9;
    mesh.scale.setScalar(scale);
    mesh.userData = {
      baseY: mesh.position.y,
      offset: Math.random() * Math.PI * 2,
      floatSpeed: 0.35 + Math.random() * 0.6,
      floatAmount: 0.22 + Math.random() * 0.5,
      rotation: {
        x: (Math.random() - 0.5) * 0.012,
        y: (Math.random() - 0.5) * 0.018,
      },
    };
    shapes.push(mesh);
    world.add(mesh);
  }

  return shapes;
}

function createEnergyArc(radius, y, color, opacity) {
  const points = [];
  const segments = 64;
  for (let index = 0; index <= segments; index += 1) {
    const progress = index / segments;
    const angle = -Math.PI * 0.85 + progress * Math.PI * 1.35;
    points.push(new THREE.Vector3(
      Math.cos(angle) * radius,
      y + Math.sin(angle * 2.4) * 0.12,
      Math.sin(angle) * radius * 0.42,
    ));
  }

  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  return new THREE.Line(
    geometry,
    new THREE.LineBasicMaterial({ color, transparent: true, opacity, blending: THREE.AdditiveBlending }),
  );
}

function makeCircleTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');
  const gradient = context.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  gradient.addColorStop(0, 'rgba(255,255,255,1)');
  gradient.addColorStop(0.35, 'rgba(255,255,255,0.72)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

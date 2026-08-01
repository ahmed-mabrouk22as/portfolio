import React, { useState, Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, Float, Line, Html } from '@react-three/drei';
import * as THREE from 'three';
import { SKILL_CATEGORIES } from '../../data/portfolioData';
import { Badge } from '../common/Badge';
import { TiltCard } from '../common/TiltCard';
import { ErrorBoundary } from '../common/ErrorBoundary';
import { Monitor, Layers, Sparkles } from 'lucide-react';

interface NodeData {
  name: string;
  category: string;
  pos: [number, number, number];
  color: string;
}

const NODES_DATA: NodeData[] = [
  { name: 'React.js', category: 'frameworks', pos: [-2.4, 1.4, 0.4], color: '#8B5CF6' },
  { name: 'Redux Toolkit', category: 'frameworks', pos: [-1.2, 2.4, -0.6], color: '#8B5CF6' },
  { name: 'TypeScript', category: 'core', pos: [1.4, 1.8, 0.2], color: '#38BDF8' },
  { name: 'JavaScript ES6+', category: 'core', pos: [2.6, 0.8, -0.4], color: '#38BDF8' },
  { name: 'Tailwind CSS', category: 'styling', pos: [-2.8, -1.2, 0.6], color: '#F59E0B' },
  { name: 'Framer Motion', category: 'motion', pos: [0, 0, 0.8], color: '#8B5CF6' },
  { name: 'REST APIs', category: 'integration', pos: [2.4, -1.4, -0.5], color: '#34D399' },
  { name: 'Git & GitHub', category: 'tools', pos: [-0.6, -2.2, 0.2], color: '#38BDF8' },
  { name: 'React Native', category: 'mobile', pos: [1.6, -2.4, -0.3], color: '#F59E0B' },
];

const Node3D: React.FC<{
  node: NodeData;
  isHighlighted?: boolean;
  isSelected?: boolean;
  onHover: (name: string | null) => void;
}> = ({ node, isHighlighted, isSelected, onHover }) => {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.y += Math.sin(state.clock.getElapsedTime() * 2 + node.pos[0]) * 0.003;
      meshRef.current.rotation.y += 0.01;
    }
  });

  const active = isSelected || isHighlighted;

  return (
    <group position={node.pos}>
      <Float speed={2.5} rotationIntensity={0.3} floatIntensity={0.6}>
        <Sphere
          ref={meshRef}
          args={[0.38, 32, 32]}
          onPointerOver={(e) => {
            e.stopPropagation();
            onHover(node.name);
          }}
          onPointerOut={() => onHover(null)}
        >
          <meshStandardMaterial
            color={active ? '#38BDF8' : node.color}
            emissive={active ? '#38BDF8' : node.color}
            emissiveIntensity={active ? 1.2 : 0.4}
            roughness={0.2}
            metalness={0.8}
          />
        </Sphere>
        <Html position={[0, -0.6, 0]} center distanceFactor={10}>
          <div className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold whitespace-nowrap select-none pointer-events-none transition-all ${
            active ? 'bg-sky-500 text-white shadow-lg' : 'bg-black/70 text-gray-300 border border-white/10'
          }`}>
            {node.name}
          </div>
        </Html>
      </Float>
    </group>
  );
};

const SkillGraph3D: React.FC<{
  selectedCategory: string | null;
  hoveredNode: string | null;
  setHoveredNode: (name: string | null) => void;
}> = ({ selectedCategory, hoveredNode, setHoveredNode }) => {
  const groupRef = useRef<THREE.Group>(null!);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.0015;
    }
  });

  return (
    <Canvas dpr={[1, 1.5]} gl={{ powerPreference: 'high-performance', antialias: true }} camera={{ position: [0, 0, 7], fov: 45 }}>
      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <pointLight position={[-5, -5, -5]} intensity={0.8} color="#8B5CF6" />
      <pointLight position={[5, -5, 5]} intensity={0.8} color="#38BDF8" />

      <Suspense fallback={null}>
        <group ref={groupRef}>
          {NODES_DATA.map((node) => {
            const isSelected = selectedCategory === node.category;
            const isHighlighted = hoveredNode === node.name;
            return (
              <Node3D
                key={node.name}
                node={node}
                isSelected={isSelected}
                isHighlighted={isHighlighted}
                onHover={setHoveredNode}
              />
            );
          })}

          {/* Connect node lines */}
          {NODES_DATA.slice(0, NODES_DATA.length - 1).map((node, i) => (
            <Line
              key={i}
              points={[node.pos, NODES_DATA[(i + 1) % NODES_DATA.length].pos]}
              color="#8B5CF6"
              lineWidth={1}
              transparent
              opacity={0.3}
            />
          ))}
        </group>
      </Suspense>
    </Canvas>
  );
};

export const SkillsConsole: React.FC = React.memo(() => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const [is3DMode, setIs3DMode] = useState(true);

  return (
    <section id="skills" className="py-24 px-6 lg:px-12 border-t border-border-custom bg-bg-base relative">
      <div className="max-w-7xl mx-auto space-y-12">
        {/* Section Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono text-sky-400 tracking-wide uppercase px-3 py-1 rounded-full bg-sky-500/10 border border-sky-400/30">
              // 03 — 3D SKILL GALAXY & NODE CONSTELLATION
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mt-2">
              Interactive 3D Skill Topology
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIs3DMode(!is3DMode)}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-sky-400/40 bg-sky-500/10 text-xs font-mono text-sky-400 hover:bg-sky-500/20 transition-all shadow-sm font-semibold"
            >
              {is3DMode ? <Monitor className="w-4 h-4 text-sky-400" /> : <Layers className="w-4 h-4 text-sky-400" />}
              <span>{is3DMode ? '3D GALAXY VIEW' : '2D GRID VIEW'}</span>
            </button>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-border-custom font-mono text-xs">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-3.5 py-1.5 rounded-full transition-all ${
              selectedCategory === null
                ? 'bg-sky-500 text-white font-semibold shadow-md'
                : 'bg-bg-raised text-text-muted hover:text-text-primary border border-border-custom'
            }`}
          >
            [ALL CATEGORIES]
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(selectedCategory === cat.id ? null : cat.id)}
              className={`px-3.5 py-1.5 rounded-full transition-all ${
                selectedCategory === cat.id
                  ? 'bg-sky-500 text-white font-semibold shadow-md'
                  : 'bg-bg-raised text-text-muted hover:text-text-primary border border-border-custom'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* 3D Canvas Box vs 2D Grid View */}
        {is3DMode ? (
          <ErrorBoundary
            fallback={
              <div className="p-8 rounded-3xl border border-border-custom glass-soothing text-center space-y-3">
                <p className="text-xs font-mono text-text-muted">
                  Interactive Topology Grid active below.
                </p>
              </div>
            }
          >
            <div className="relative w-full h-[340px] sm:h-[460px] rounded-3xl border border-sky-400/30 glass-soothing overflow-hidden shadow-2xl touch-pan-y">
              <div className="absolute top-4 left-4 z-10 text-xs font-mono text-sky-400 bg-bg-base/90 px-3.5 py-2 rounded-xl border border-sky-400/40 flex items-center gap-2 shadow-lg">
                <Sparkles className="w-4 h-4 text-sky-400 animate-pulse" />
                <span>3D INTERACTIVE WEBGL GALAXY • ROTATING CONSTELLATION</span>
              </div>

              <SkillGraph3D
                selectedCategory={selectedCategory}
                hoveredNode={hoveredNode}
                setHoveredNode={setHoveredNode}
              />

              {hoveredNode && (
                <div className="absolute bottom-4 right-4 z-10 text-xs font-mono text-sky-400 bg-bg-base/90 px-4 py-2 rounded-xl border border-sky-400/40 shadow-lg">
                  ACTIVE_NODE: <span className="text-white font-bold">{hoveredNode}</span>
                </div>
              )}
            </div>
          </ErrorBoundary>
        ) : null}

        {/* 2D Tilt Card Breakdown Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.filter((cat) => !selectedCategory || cat.id === selectedCategory).map((cat) => (
            <TiltCard key={cat.id} maxTilt={6}>
              <div className="glass-soothing p-6 rounded-2xl space-y-4 h-full border border-border-custom hover:border-sky-400/40 transition-colors">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-text-primary text-lg">
                    {cat.name}
                  </h3>
                  <span className="text-[10px] font-mono text-sky-400 uppercase font-bold">
                    {cat.skills.length} MODULES
                  </span>
                </div>
                <p className="text-xs text-text-muted font-body leading-relaxed">
                  {cat.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {cat.skills.map((sk) => (
                    <Badge key={sk.name} variant={sk.highlight ? 'signal' : 'default'}>
                      {sk.name}
                    </Badge>
                  ))}
                </div>
              </div>
            </TiltCard>
          ))}
        </div>
      </div>
    </section>
  );
});


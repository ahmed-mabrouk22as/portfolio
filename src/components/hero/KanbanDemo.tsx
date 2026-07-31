import React, { useState } from 'react';
import { motion, Reorder } from 'framer-motion';
import { GripVertical, Layers, CheckCircle2, RefreshCw } from 'lucide-react';

interface TaskCard {
  id: string;
  title: string;
  tag: string;
  status: string;
}

const INITIAL_CARDS: TaskCard[] = [
  { id: '1', title: 'Redux Toolkit Store Normalization', tag: 'State', status: 'Optimal' },
  { id: '2', title: 'Protected Route Auth Provider', tag: 'Security', status: 'Guarded' },
  { id: '3', title: 'Framer Motion Shared Element Morph', tag: 'UI Craft', status: 'Smooth' },
  { id: '4', title: 'Memoized Selectors (Reselect)', tag: 'Perf', status: 'Cached' },
];

export const KanbanDemo: React.FC = () => {
  const [cards, setCards] = useState<TaskCard[]>(INITIAL_CARDS);
  const [activeItem, setActiveItem] = useState<string | null>(null);

  const resetCards = () => setCards(INITIAL_CARDS);

  return (
    <div className="w-full bg-bg-raised/90 rounded-lg border border-border-custom shadow-2xl overflow-hidden backdrop-blur-xl">
      {/* Code Editor / Window Chrome */}
      <div className="flex items-center justify-between px-4 py-3 bg-bg-overlay/80 border-b border-border-custom">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
          <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block"></span>
          <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block"></span>
        </div>
        <span className="text-xs font-mono text-text-muted flex items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-signal" /> LiveStateDemo.tsx (Draggable)
        </span>
        <button
          onClick={resetCards}
          className="text-text-muted hover:text-signal p-1 rounded transition-colors"
          title="Reset board state"
        >
          <RefreshCw className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Interactive Reorder List */}
      <div className="p-4 space-y-3">
        <div className="flex items-center justify-between text-[11px] font-mono text-text-muted mb-1 px-1">
          <span>ACTIVE PIPELINE STATE</span>
          <span className="text-data">REORDER CARDS ↓</span>
        </div>

        <Reorder.Group axis="y" values={cards} onReorder={setCards} className="space-y-2">
          {cards.map((card) => (
            <Reorder.Item
              key={card.id}
              value={card}
              onDragStart={() => setActiveItem(card.id)}
              onDragEnd={() => setActiveItem(null)}
              className="touch-none select-none"
            >
              <motion.div
                whileHover={{ scale: 1.01 }}
                className={`flex items-center justify-between p-3 rounded border transition-all duration-150 cursor-grab active:cursor-grabbing ${
                  activeItem === card.id
                    ? 'bg-signal/15 border-signal shadow-signal-glow'
                    : 'bg-bg-base/70 border-border-custom hover:border-signal/40'
                }`}
              >
                <div className="flex items-center gap-3">
                  <GripVertical className="w-4 h-4 text-text-muted shrink-0" />
                  <div>
                    <h4 className="text-xs font-mono font-medium text-text-primary">
                      {card.title}
                    </h4>
                    <span className="text-[10px] font-mono text-text-muted">
                      [{card.tag}]
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-signal/10 text-signal text-[10px] font-mono border border-signal/20">
                  <CheckCircle2 className="w-3 h-3 text-signal" />
                  <span>{card.status}</span>
                </div>
              </motion.div>
            </Reorder.Item>
          ))}
        </Reorder.Group>
      </div>

      {/* Real-time State Output Footer */}
      <div className="px-4 py-2.5 bg-bg-base/90 border-t border-border-custom flex items-center justify-between text-[10px] font-mono text-text-muted">
        <span>STATE: REORDER_ARRAY_SYNCED</span>
        <span className="text-signal">{cards.length} SLICES ACTIVE</span>
      </div>
    </div>
  );
};

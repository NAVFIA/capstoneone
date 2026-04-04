// src/components/FeatureCard.jsx
import { GlassCard } from './GlassCard';

export function FeatureCard({ icon: Icon, title, description }) {
  return (
    <GlassCard className="p-6 text-center hover:scale-105 transition-transform duration-300">
      <div className="flex justify-center mb-4">
        <div className="p-3 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full">
          <Icon className="w-8 h-8 text-white" />
        </div>
      </div>
      <h3 className="text-xl font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </GlassCard>
  );
}
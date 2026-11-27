import React from 'react';
import {
  Globe,
  Layers,
  Smartphone,
  Cpu,
  Palette,
  BrainCircuit,
  Compass,
} from 'lucide-react';
import type { ServiceItem } from '../data/services';

export const ServiceIcon: React.FC<{
  name: ServiceItem['iconName'];
  className?: string;
}> = ({ name, className = 'h-6 w-6' }) => {
  switch (name) {
    case 'Globe':
      return <Globe className={className} />;
    case 'Layers':
      return <Layers className={className} />;
    case 'Smartphone':
      return <Smartphone className={className} />;
    case 'Cpu':
      return <Cpu className={className} />;
    case 'Palette':
      return <Palette className={className} />;
    case 'BrainCircuit':
      return <BrainCircuit className={className} />;
    case 'Compass':
      return <Compass className={className} />;
  }
};

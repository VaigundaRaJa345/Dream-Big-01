import React from 'react';
import {
  Globe,
  LayoutTemplate,
  Megaphone,
  Share2,
  Palette,
  Video,
  Search,
  Workflow,
} from 'lucide-react';
import type { ServiceIconKey } from '../types';

interface ServiceIconProps {
  iconKey: ServiceIconKey;
  className?: string;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({
  iconKey,
  className = 'w-5 h-5',
}) => {
  switch (iconKey) {
    case 'globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'layout':
      return <LayoutTemplate className={className} aria-hidden="true" />;
    case 'megaphone':
      return <Megaphone className={className} aria-hidden="true" />;
    case 'share':
      return <Share2 className={className} aria-hidden="true" />;
    case 'palette':
      return <Palette className={className} aria-hidden="true" />;
    case 'video':
      return <Video className={className} aria-hidden="true" />;
    case 'search':
      return <Search className={className} aria-hidden="true" />;
    case 'workflow':
      return <Workflow className={className} aria-hidden="true" />;
  }
};

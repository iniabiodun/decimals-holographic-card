export interface CardSettings {
  shimmer: {
    intensity: number; // 0-1
    color: string;
    pattern: 'radial' | 'linear' | 'conic';
    speed: number; // 0-2
    enabled: boolean;
  };
  tilt: {
    maxAngle: number; // 0-30
    sensitivity: number; // 0-2
    damping: number; // 0-1
    enabled: boolean;
  };
  effects: {
    shadowIntensity: number; // 0-1
    borderRadius: number; // 0-32
    scaleOnHover: number; // 1-1.2
    glowIntensity: number; // 0-1
    glowColor: string;
  };
}

export interface CardCustomizerProps {
  onImageChange: (imageUrl: string) => void;
  onSettingsChange: (settings: CardSettings) => void;
  initialSettings?: CardSettings;
}

export const defaultCardSettings: CardSettings = {
  shimmer: {
    intensity: 0.4,
    color: '#c0c0c0',
    pattern: 'radial',
    speed: 1,
    enabled: true,
  },
  tilt: {
    maxAngle: 15,
    sensitivity: 1,
    damping: 0.8,
    enabled: true,
  },
  effects: {
    shadowIntensity: 0.5,
    borderRadius: 16,
    scaleOnHover: 1.05,
    glowIntensity: 0.2,
    glowColor: '#ffffff',
  },
};

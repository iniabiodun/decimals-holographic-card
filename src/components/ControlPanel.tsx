import React from 'react';
import { CardSettings } from '../types/cardCustomizer';

interface ControlPanelProps {
  settings: CardSettings;
  onSettingsChange: (settings: CardSettings) => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({ settings, onSettingsChange }) => {
  const updateShimmer = (key: keyof CardSettings['shimmer'], value: any) => {
    onSettingsChange({
      ...settings,
      shimmer: { ...settings.shimmer, [key]: value }
    });
  };

  const updateTilt = (key: keyof CardSettings['tilt'], value: any) => {
    onSettingsChange({
      ...settings,
      tilt: { ...settings.tilt, [key]: value }
    });
  };

  const updateEffects = (key: keyof CardSettings['effects'], value: any) => {
    onSettingsChange({
      ...settings,
      effects: { ...settings.effects, [key]: value }
    });
  };

  const ControlSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white rounded-lg p-4 shadow-sm border">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{title}</h3>
      <div className="space-y-4">
        {children}
      </div>
    </div>
  );

  const SliderControl: React.FC<{
    label: string;
    value: number;
    min: number;
    max: number;
    step?: number;
    onChange: (value: number) => void;
    disabled?: boolean;
  }> = ({ label, value, min, max, step = 0.01, onChange, disabled = false }) => (
    <div className="space-y-2">
      <div className="flex justify-between items-center">
        <label className="text-sm font-medium text-gray-700">{label}</label>
        <span className="text-sm text-gray-500">{value.toFixed(2)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        disabled={disabled}
        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
      />
    </div>
  );

  const ToggleControl: React.FC<{
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
  }> = ({ label, checked, onChange }) => (
    <div className="flex items-center justify-between">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <button
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
          checked ? 'bg-blue-600' : 'bg-gray-200'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  );

  const ColorControl: React.FC<{
    label: string;
    value: string;
    onChange: (value: string) => void;
  }> = ({ label, value, onChange }) => (
    <div className="space-y-2">
      <label className="text-sm font-medium text-gray-700">{label}</label>
      <div className="flex items-center space-x-2">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-8 h-8 rounded border border-gray-300 cursor-pointer"
        />
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 px-3 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <ControlSection title="✨ Shimmer Effects">
        <ToggleControl
          label="Enable Shimmer"
          checked={settings.shimmer.enabled}
          onChange={(enabled) => updateShimmer('enabled', enabled)}
        />
        <SliderControl
          label="Intensity"
          value={settings.shimmer.intensity}
          min={0}
          max={1}
          step={0.01}
          onChange={(value) => updateShimmer('intensity', value)}
          disabled={!settings.shimmer.enabled}
        />
        <ColorControl
          label="Color"
          value={settings.shimmer.color}
          onChange={(value) => updateShimmer('color', value)}
        />
        <div className="space-y-2">
          <label className="text-sm font-medium text-gray-700">Pattern</label>
          <select
            value={settings.shimmer.pattern}
            onChange={(e) => updateShimmer('pattern', e.target.value)}
            disabled={!settings.shimmer.enabled}
            className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="radial">Radial</option>
            <option value="linear">Linear</option>
            <option value="conic">Conic</option>
          </select>
        </div>
        <SliderControl
          label="Animation Speed"
          value={settings.shimmer.speed}
          min={0}
          max={2}
          step={0.1}
          onChange={(value) => updateShimmer('speed', value)}
          disabled={!settings.shimmer.enabled}
        />
      </ControlSection>

      <ControlSection title="🎯 Tilt Effects">
        <ToggleControl
          label="Enable Tilt"
          checked={settings.tilt.enabled}
          onChange={(enabled) => updateTilt('enabled', enabled)}
        />
        <SliderControl
          label="Max Angle"
          value={settings.tilt.maxAngle}
          min={0}
          max={30}
          step={1}
          onChange={(value) => updateTilt('maxAngle', value)}
          disabled={!settings.tilt.enabled}
        />
        <SliderControl
          label="Sensitivity"
          value={settings.tilt.sensitivity}
          min={0}
          max={2}
          step={0.1}
          onChange={(value) => updateTilt('sensitivity', value)}
          disabled={!settings.tilt.enabled}
        />
        <SliderControl
          label="Smoothness"
          value={settings.tilt.damping}
          min={0}
          max={1}
          step={0.01}
          onChange={(value) => updateTilt('damping', value)}
          disabled={!settings.tilt.enabled}
        />
      </ControlSection>

      <ControlSection title="🎨 Visual Effects">
        <SliderControl
          label="Shadow Intensity"
          value={settings.effects.shadowIntensity}
          min={0}
          max={1}
          step={0.01}
          onChange={(value) => updateEffects('shadowIntensity', value)}
        />
        <SliderControl
          label="Border Radius"
          value={settings.effects.borderRadius}
          min={0}
          max={32}
          step={1}
          onChange={(value) => updateEffects('borderRadius', value)}
        />
        <SliderControl
          label="Hover Scale"
          value={settings.effects.scaleOnHover}
          min={1}
          max={1.2}
          step={0.01}
          onChange={(value) => updateEffects('scaleOnHover', value)}
        />
        <SliderControl
          label="Glow Intensity"
          value={settings.effects.glowIntensity}
          min={0}
          max={1}
          step={0.01}
          onChange={(value) => updateEffects('glowIntensity', value)}
        />
        <ColorControl
          label="Glow Color"
          value={settings.effects.glowColor}
          onChange={(value) => updateEffects('glowColor', value)}
        />
      </ControlSection>
    </div>
  );
};

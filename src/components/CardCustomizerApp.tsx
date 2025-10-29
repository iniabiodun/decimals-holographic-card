import React, { useState } from 'react';
import { TiltingCard } from './generated/TiltingCard';
import { ImageUpload } from './ImageUpload';
import { ControlPanel } from './ControlPanel';
import { CardSettings, defaultCardSettings } from '../types/cardCustomizer';

export const CardCustomizerApp: React.FC = () => {
  const [imageUrl, setImageUrl] = useState<string>('');
  const [settings, setSettings] = useState<CardSettings>(defaultCardSettings);

  const handleImageUpload = (url: string) => {
    setImageUrl(url);
  };

  const handleSettingsChange = (newSettings: CardSettings) => {
    setSettings(newSettings);
  };

  const handleExport = () => {
    // Create a canvas to capture the card
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = 380;
    canvas.height = 480;

    // For now, we'll just download the original image
    // In a real implementation, you'd render the card to canvas
    if (imageUrl) {
      const link = document.createElement('a');
      link.download = 'custom-card.png';
      link.href = imageUrl;
      link.click();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Card Customizer
          </h1>
          <p className="text-lg text-gray-600">
            Upload a PNG image and customize your tilting card effects
          </p>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-4 gap-8">
          {/* Left Column - Image Upload */}
          <div className="xl:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Upload Image
              </h2>
              <ImageUpload 
                onImageUpload={handleImageUpload}
                currentImage={imageUrl}
              />
              {imageUrl && (
                <div className="mt-4">
                  <button
                    onClick={handleExport}
                    className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Export Card
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Controls */}
          <div className="xl:col-span-1">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Customize Effects
              </h2>
              <ControlPanel 
                settings={settings}
                onSettingsChange={handleSettingsChange}
              />
            </div>
          </div>

          {/* Center Column - Preview (Wider) */}
          <div className="xl:col-span-2">
            <div className="bg-white rounded-xl shadow-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">
                Live Preview
              </h2>
              <div className="flex justify-center">
                {imageUrl ? (
                  <TiltingCard 
                    portraitImage={imageUrl}
                    settings={settings}
                  />
                ) : (
                  <div className="w-[380px] h-[480px] bg-gray-100 rounded-2xl flex items-center justify-center border-2 border-dashed border-gray-300">
                    <div className="text-center">
                      <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <p className="mt-2 text-sm text-gray-500">
                        Upload an image to see preview
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add CSS for shimmer animation */}
      <style>{`
        @keyframes shimmer {
          0% { opacity: 0.3; }
          100% { opacity: 1; }
        }
        
        @keyframes silverShimmer {
          0% { 
            opacity: 0.2;
            transform: scale(0.8) rotate(0deg);
          }
          50% { 
            opacity: 0.6;
            transform: scale(1.1) rotate(180deg);
          }
          100% { 
            opacity: 0.3;
            transform: scale(0.9) rotate(360deg);
          }
        }
        
        .shimmer-container {
          will-change: background-position, opacity;
        }
        
        .slider::-webkit-slider-thumb {
          appearance: none;
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          box-shadow: 0 0 2px 0 #555;
        }
        
        .slider::-moz-range-thumb {
          height: 20px;
          width: 20px;
          border-radius: 50%;
          background: #3b82f6;
          cursor: pointer;
          border: none;
          box-shadow: 0 0 2px 0 #555;
        }
      `}</style>
    </div>
  );
};

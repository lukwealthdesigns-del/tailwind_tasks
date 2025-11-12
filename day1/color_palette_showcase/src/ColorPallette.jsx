import React from 'react';

const ColorPalette = () => {
  const nigerianFlagColors = [
    { name: 'Nigerian Green', hex: '#008751', rgb: 'rgb(0, 135, 81)' },
    { name: 'Nigerian White', hex: '#FFFFFF', rgb: 'rgb(255, 255, 255)' }
  ];

  const naijaGreenShades = [
    { shade: '50', hex: '#F0FDF7', rgb: 'rgb(240, 253, 247)' },
    { shade: '100', hex: '#DCFCE7', rgb: 'rgb(220, 252, 231)' },
    { shade: '200', hex: '#BBF7D0', rgb: 'rgb(187, 247, 208)' },
    { shade: '300', hex: '#86EFAC', rgb: 'rgb(134, 239, 172)' },
    { shade: '400', hex: '#4ADE80', rgb: 'rgb(74, 222, 128)' },
    { shade: '500', hex: '#22C55E', rgb: 'rgb(34, 197, 94)' },
    { shade: '600', hex: '#16A34A', rgb: 'rgb(22, 163, 74)' },
    { shade: '700', hex: '#15803D', rgb: 'rgb(21, 128, 61)' },
    { shade: '800', hex: '#166534', rgb: 'rgb(22, 101, 52)' },
    { shade: '900', hex: '#14532D', rgb: 'rgb(20, 83, 45)' },
    { shade: '950', hex: '#052E16', rgb: 'rgb(5, 46, 22)' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">

        <div className="mb-12 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
             Nigerian Color Palette 
          </h1>
          <p className="text-gray-600">Official flag colors and Naija green variations</p>
        </div>


        <section className="mb-12">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Nigerian Flag Colors</h2>
          <div className="grid grid-cols-2 gap-6 max-w-2xl">
            {nigerianFlagColors.map((color) => (
              <div key={color.name} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div 
                  className="h-40 w-full"
                  style={{ backgroundColor: color.hex }}
                ></div>
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 mb-1">{color.name}</h3>
                  <p className="text-sm text-gray-600 font-mono">{color.hex}</p>
                  <p className="text-xs text-gray-500 font-mono mt-1">{color.rgb}</p>
                </div>
              </div>
            ))}
          </div>
        </section>


        <section>
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Naija Green Shades (50-950)</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {naijaGreenShades.map((color) => (
              <div key={color.shade} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div 
                  className="h-32 w-full flex items-center justify-center"
                  style={{ backgroundColor: color.hex }}
                >
                  <span 
                    className={`font-bold text-sm ${
                      parseInt(color.shade) <= 400 ? 'text-gray-900' : 'text-white'
                    }`}
                  >
                    {color.shade}
                  </span>
                </div>
                <div className="p-3">
                  <h3 className="font-semibold text-gray-900 text-sm mb-1">
                    Green {color.shade}
                  </h3>
                  <p className="text-xs text-gray-600 font-mono">{color.hex}</p>
                  <p className="text-xs text-gray-500 font-mono mt-1">{color.rgb}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

   
        <section className="mt-12 bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Usage Guide</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <div className="flex items-center mb-2">
                <div className="w-6 h-6 bg-green-50 rounded mr-2"></div>
                <span className="font-semibold text-sm">50-200</span>
              </div>
              <p className="text-sm text-gray-600">Backgrounds, subtle accents</p>
            </div>
            <div>
              <div className="flex items-center mb-2">
                <div className="w-6 h-6 bg-green-500 rounded mr-2"></div>
                <span className="font-semibold text-sm">400-600</span>
              </div>
              <p className="text-sm text-gray-600">Primary buttons, highlights</p>
            </div>
            <div>
              <div className="flex items-center mb-2">
                <div className="w-6 h-6 bg-green-900 rounded mr-2"></div>
                <span className="font-semibold text-sm">700-950</span>
              </div>
              <p className="text-sm text-gray-600">Text, dark themes</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ColorPalette;
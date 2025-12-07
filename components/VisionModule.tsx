import React, { useState } from 'react';
import { Image as ImageIcon, Wand2, Download, Share2, Loader2, Sparkles } from 'lucide-react';
import { GeneratedImage } from '../types';
import { generateImage } from '../services/gemini';

const VisionModule: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [gallery, setGallery] = useState<GeneratedImage[]>([]);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim() || isGenerating) return;

    setIsGenerating(true);
    try {
      const imageUrl = await generateImage(prompt);
      const newImage: GeneratedImage = {
        id: Date.now().toString(),
        url: imageUrl,
        prompt: prompt,
        timestamp: new Date()
      };
      setGallery(prev => [newImage, ...prev]);
      setPrompt('');
    } catch (error) {
      alert("Failed to generate image. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Vision Studio</h2>
          <p className="text-slate-400 mt-1">Transform text into stunning visuals using Gemini 2.5 Flash Image.</p>
        </div>
        <div className="bg-purple-500/10 px-4 py-2 rounded-full border border-purple-500/20 text-purple-400 text-sm font-medium flex items-center gap-2">
           <Wand2 size={16} />
           100+ Styles Supported
        </div>
      </div>

      {/* Generator Input */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl">
        <form onSubmit={handleGenerate} className="flex gap-4">
          <div className="flex-1 relative group">
             <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl opacity-20 group-hover:opacity-40 transition duration-500 blur"></div>
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Describe what you want to see... (e.g., 'A futuristic city on Mars, neon lights, 8k resolution')"
              className="relative w-full bg-slate-950 text-white placeholder-slate-500 border border-slate-800 rounded-xl px-4 py-4 focus:outline-none focus:ring-0"
            />
          </div>
          <button
            type="submit"
            disabled={isGenerating || !prompt.trim()}
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white px-8 rounded-xl font-semibold transition-all shadow-lg shadow-blue-900/20 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed min-w-[160px] justify-center"
          >
            {isGenerating ? (
              <>
                <Loader2 size={20} className="animate-spin" />
                <span>Creating...</span>
              </>
            ) : (
              <>
                <Sparkles size={20} />
                <span>Generate</span>
              </>
            )}
          </button>
        </form>
      </div>

      {/* Gallery Grid */}
      <div className="flex-1 overflow-y-auto">
        {gallery.length === 0 ? (
          <div className="h-64 flex flex-col items-center justify-center text-slate-500 border-2 border-dashed border-slate-800 rounded-2xl bg-slate-900/50">
            <ImageIcon size={48} className="mb-4 opacity-50" />
            <p>Your generated masterpieces will appear here</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gallery.map((img) => (
              <div key={img.id} className="group relative rounded-2xl overflow-hidden border border-slate-800 bg-slate-900 shadow-lg hover:shadow-2xl transition-all duration-300">
                <div className="aspect-square bg-slate-950 relative overflow-hidden">
                    <img src={img.url} alt={img.prompt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                        <p className="text-white text-sm line-clamp-2 mb-3">{img.prompt}</p>
                        <div className="flex gap-2">
                            <button className="flex-1 bg-white/10 hover:bg-white/20 text-white py-2 rounded-lg text-xs font-medium backdrop-blur-sm transition-colors flex items-center justify-center gap-2">
                                <Download size={14} /> Save
                            </button>
                            <button className="flex-1 bg-blue-600/80 hover:bg-blue-600 text-white py-2 rounded-lg text-xs font-medium backdrop-blur-sm transition-colors flex items-center justify-center gap-2">
                                <Share2 size={14} /> Share
                            </button>
                        </div>
                    </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default VisionModule;
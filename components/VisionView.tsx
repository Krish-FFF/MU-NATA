import React, { useState, useRef } from 'react';
import { analyzeImageContent } from '../services/gemini';
import { Upload, Loader, Activity } from './Icons';

export const VisionView: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [prompt, setPrompt] = useState("Predict engagement score and brand safety risk.");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result as string);
        setAnalysis(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    setAnalysis(null);

    try {
      const base64Data = selectedImage.split(',')[1];
      const result = await analyzeImageContent(base64Data, prompt);
      setAnalysis(result);
    } catch (error) {
      setAnalysis("Error analyzing image. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="h-full overflow-y-auto p-8 text-slate-200 bg-slate-900">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="text-center space-y-2">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">Content Intelligence</h2>
          <p className="text-slate-400">Upload draft posts or competitor content to get AI-powered performance predictions and brand safety checks.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div 
              className="border-2 border-dashed border-slate-600 rounded-2xl h-80 flex flex-col items-center justify-center bg-slate-800/50 hover:bg-slate-800 transition-colors cursor-pointer relative overflow-hidden group"
              onClick={() => fileInputRef.current?.click()}
            >
              {selectedImage ? (
                <img src={selectedImage} alt="Preview" className="w-full h-full object-contain" />
              ) : (
                <div className="text-center p-6 space-y-2">
                  <Upload className="mx-auto text-slate-400" size={48} />
                  <p className="text-slate-400 font-medium">Click to upload visual content</p>
                  <p className="text-xs text-slate-500">Supported formats: PNG, JPG</p>
                </div>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*" 
                className="hidden" 
              />
            </div>

            <div className="space-y-2">
               <label className="text-sm font-medium text-slate-400">Analysis Goal</label>
               <div className="flex gap-2">
                 <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-4 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:outline-none"
                 />
                 <button
                  onClick={handleAnalyze}
                  disabled={!selectedImage || isAnalyzing}
                  className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-2 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-2"
                 >
                   {isAnalyzing ? <Loader size={18} /> : <Activity size={18} />}
                   Audit
                 </button>
               </div>
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700 min-h-[320px]">
            <h3 className="text-lg font-semibold mb-4 text-purple-400">Audit Report</h3>
            {isAnalyzing ? (
              <div className="flex flex-col items-center justify-center h-48 space-y-4">
                <Loader size={32} className="text-purple-500" />
                <p className="text-slate-500 animate-pulse">Running computer vision models...</p>
              </div>
            ) : analysis ? (
              <div className="prose prose-invert max-w-none text-slate-300 text-sm whitespace-pre-wrap leading-relaxed">
                {analysis}
              </div>
            ) : (
              <div className="flex items-center justify-center h-48 text-slate-600 italic">
                Upload content to see engagement predictions and safety scores.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
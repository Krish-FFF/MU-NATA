import React, { useState, useEffect, useRef } from 'react';
import { getLiveClient, models } from '../services/gemini';
import { LiveServerMessage, Modality } from '@google/genai';
import { base64ToBytes, decodeAudioData, createPcmBlob } from '../utils/audioUtils';
import { Mic, StopCircle } from './Icons';

export const LiveView: React.FC = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const audioContextRef = useRef<AudioContext | null>(null);
  const inputContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const sessionPromiseRef = useRef<Promise<any> | null>(null);

  const cleanup = () => {
    if (processorRef.current) {
        processorRef.current.disconnect();
        processorRef.current.onaudioprocess = null;
    }
    if (sourceRef.current) {
        sourceRef.current.disconnect();
    }
    if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
    }
    if (inputContextRef.current) {
        inputContextRef.current.close();
    }
    if (audioContextRef.current) {
        audioContextRef.current.close();
    }
    activeSourcesRef.current.forEach(source => {
        try { source.stop(); } catch(e) {}
    });
    activeSourcesRef.current.clear();
    sessionPromiseRef.current = null;
    setIsConnected(false);
    setIsSpeaking(false);
  };

  useEffect(() => {
    return () => {
      cleanup();
    };
  }, []);

  const startSession = async () => {
    setError(null);
    setIsConnected(true);

    try {
      const liveClient = getLiveClient();
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      inputContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const sessionPromise = liveClient.connect({
        model: models.live,
        config: {
            responseModalities: [Modality.AUDIO],
            speechConfig: {
                voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } },
            },
            systemInstruction: "You are an expert Pitch Coach for influencers. Listen to their pitch to a brand and provide real-time feedback on confidence, clarity, and persuasion. Roleplay as a brand manager if needed.",
        },
        callbacks: {
            onopen: () => {
                console.log("Live Session Opened");
                if (!inputContextRef.current || !streamRef.current) return;

                const inputCtx = inputContextRef.current;
                const source = inputCtx.createMediaStreamSource(streamRef.current);
                const processor = inputCtx.createScriptProcessor(4096, 1, 1);
                
                processor.onaudioprocess = (e) => {
                    const inputData = e.inputBuffer.getChannelData(0);
                    const pcmBlob = createPcmBlob(inputData);
                    
                    sessionPromise.then((session: any) => {
                        session.sendRealtimeInput({ media: pcmBlob });
                    }).catch(err => console.error("Send Input Error", err));
                };

                source.connect(processor);
                processor.connect(inputCtx.destination);
                sourceRef.current = source;
                processorRef.current = processor;
            },
            onmessage: async (message: LiveServerMessage) => {
                if (!audioContextRef.current) return;
                
                const interrupted = message.serverContent?.interrupted;
                if (interrupted) {
                    activeSourcesRef.current.forEach(s => {
                        try { s.stop(); } catch (e) {}
                    });
                    activeSourcesRef.current.clear();
                    nextStartTimeRef.current = 0;
                    setIsSpeaking(false);
                    return;
                }

                const base64Audio = message.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
                if (base64Audio) {
                    setIsSpeaking(true);
                    const ctx = audioContextRef.current;
                    const bytes = base64ToBytes(base64Audio);
                    const audioBuffer = await decodeAudioData(bytes, ctx, 24000, 1);
                    
                    const source = ctx.createBufferSource();
                    source.buffer = audioBuffer;
                    source.connect(ctx.destination);
                    
                    nextStartTimeRef.current = Math.max(nextStartTimeRef.current, ctx.currentTime);
                    source.start(nextStartTimeRef.current);
                    nextStartTimeRef.current += audioBuffer.duration;
                    
                    activeSourcesRef.current.add(source);
                    source.onended = () => {
                        activeSourcesRef.current.delete(source);
                        if (activeSourcesRef.current.size === 0) {
                             setIsSpeaking(false);
                        }
                    };
                }
            },
            onclose: () => {
                cleanup();
            },
            onerror: (err) => {
                setError("Connection error. Please try again.");
                cleanup();
            }
        }
      });

      sessionPromiseRef.current = sessionPromise;

    } catch (err) {
        console.error("Setup Error", err);
        setError("Failed to access microphone. Check permissions.");
        setIsConnected(false);
    }
  };

  const handleToggle = () => {
    if (isConnected) {
        cleanup();
    } else {
        startSession();
    }
  };

  return (
    <div className="h-full flex flex-col items-center justify-center bg-slate-900 p-8 relative overflow-hidden">
        {isConnected && (
             <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className={`w-96 h-96 bg-red-500/10 rounded-full blur-3xl transition-all duration-500 ${isSpeaking ? 'scale-150 opacity-30' : 'scale-100 opacity-10'}`}></div>
            </div>
        )}

      <div className="z-10 text-center space-y-12">
        <div className="space-y-4">
            <h2 className="text-4xl font-bold text-white tracking-tight">Live Pitch Coach</h2>
            <p className="text-slate-400 text-lg">Practice your brand negotiation skills. Start talking to roleplay.</p>
        </div>

        <div className="relative inline-block">
             <button
                onClick={handleToggle}
                className={`
                    w-32 h-32 rounded-full flex items-center justify-center transition-all duration-300 shadow-2xl
                    ${isConnected 
                        ? 'bg-red-500 hover:bg-red-600 shadow-red-500/20' 
                        : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-500/20'
                    }
                `}
             >
                {isConnected ? <StopCircle size={48} className="text-white" /> : <Mic size={48} className="text-white" />}
             </button>
             {isConnected && (
                 <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-2 text-red-400 animate-pulse">
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                    <span className="text-sm font-medium">Live</span>
                 </div>
             )}
        </div>
        
        {error && <p className="text-red-400">{error}</p>}
      </div>
    </div>
  );
};
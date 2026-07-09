"use client";

import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  SlidersHorizontal, 
  Layers, 
  Activity, 
  Cpu, 
  Copy, 
  Check, 
  Compass,
  Upload,
  FileCode,
  Terminal as TermIcon
} from 'lucide-react';

// 1. லோகோக்களுக்கான தரவு (Logo Datasets with WhatsApp Added)
const LOGO_REGISTRY = {
  google: {
    name: "Google Mark",
    version: "v4.2_CHROMATIC",
    viewBox: "0 0 100 100",
    isCustom: false,
    matrix: [
      { id: 1, state: "Red Arc Center", x: 50, y: 10, constraint: "R_Radius: 40" },
      { id: 2, state: "Blue Vector Target", x: 90, y: 50, constraint: "X_Axis Bound" },
      { id: 3, state: "Green Base Apex", x: 50, y: 90, constraint: "Y_Axis Center" },
      { id: 4, state: "Yellow Anchor Edge", x: 9, y: 37, constraint: "Left Vector Tangent" }
    ],
    swatches: [
      { name: 'Google Blue', hex: '#4285F4', spec: 'Core Brand Primary' },
      { name: 'Google Red', hex: '#EA4335', spec: 'Dynamic Accents' },
      { name: 'Google Yellow', hex: '#FBBC05', spec: 'Luminescent Highlights' },
      { name: 'Google Green', hex: '#34A853', spec: 'Eco Interface Core' }
    ]
  },
  meta: {
    name: "Meta Infinity",
    version: "v1.0_LOOP",
    viewBox: "0 0 100 100",
    isCustom: false,
    matrix: [
      { id: 1, state: "Left Loop Node", x: 25, y: 50, constraint: "Infinity Focal L" },
      { id: 2, state: "Center Cross Over", x: 50, y: 50, constraint: "Zero Vector Intersect" },
      { id: 3, state: "Right Loop Node", x: 75, y: 50, constraint: "Infinity Focal R" }
    ],
    swatches: [
      { name: 'Meta Blue', hex: '#0064E0', spec: 'Immersive Primary' },
      { name: 'Horizon Gradient Start', hex: '#00F2FE', spec: 'Vibrant Secondary' },
      { name: 'Deep Nebula', hex: '#060913', spec: 'Canvas Fill' }
    ]
  },
  whatsapp: {
    name: "WhatsApp Connect",
    version: "v3.1_VERDANT",
    viewBox: "0 0 100 100",
    isCustom: false,
    matrix: [
      { id: 1, state: "Outer Ring Apex", x: 50, y: 10, constraint: "Circular Radius 40" },
      { id: 2, state: "Tail Vector Origin", x: 25, y: 80, constraint: "Angle 45deg Tail" },
      { id: 3, state: "Receiver Bubble L", x: 38, y: 42, constraint: "Internal Spline Start" },
      { id: 4, state: "Receiver Bubble R", x: 62, y: 58, constraint: "Internal Spline End" }
    ],
    swatches: [
      { name: 'Teal Green Dark', hex: '#075E54', spec: 'Brand Header Base' },
      { name: 'Light Green Accent', hex: '#25D366', spec: 'Primary UI Element' },
      { name: 'Outgoing Chat Green', hex: '#DCF8C6', spec: 'Luminescent Fill' }
    ]
  }
};

type LogoKey = keyof typeof LOGO_REGISTRY;

export default function LogoGuidelines() {
  const [selectedLogo, setSelectedLogo] = useState<LogoKey | 'custom'>('google');
  const [gridConstruction, setGridConstruction] = useState(true);
  const [anchorVisualizer, setAnchorVisualizer] = useState(true);
  const [safeZone, setSafeZone] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [activeNode, setActiveNode] = useState<number | null>(null);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Custom Logo Upload States
  const [customLogoSvg, setCustomLogoSvg] = useState<string>('');
  const [customLogoName, setCustomLogoName] = useState<string>('Uploaded Logo');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isCustomActive = selectedLogo === 'custom';
  const currentLogo = isCustomActive 
    ? {
        name: customLogoName,
        version: "v1.0_USER_ENGINE",
        viewBox: "0 0 100 100",
        matrix: [
          { id: 1, state: "Center Point", x: 50, y: 50, constraint: "Auto Generated Node" }
        ],
        swatches: [
          { name: 'Dynamic Light', hex: '#3B82F6', spec: 'Detected Primary' },
          { name: 'Canvas Base', hex: '#0F172A', spec: 'Container Dark' }
        ]
      }
    : LOGO_REGISTRY[selectedLogo as LogoKey];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2000);
  };

  // Processing the SVG text / File Upload
  const processSvgString = (svgContent: string, name: string = 'Custom Upload') => {
    // Basic extraction to fetch path/g content inside the SVG if available
    let innerContent = svgContent;
    if (svgContent.includes('<svg')) {
      const match = svgContent.match(/<svg[^>]*>([\s\S]*?)<\/svg>/i);
      if (match && match[1]) {
        innerContent = match[1];
      }
    }
    setCustomLogoSvg(innerContent);
    setCustomLogoName(name);
    setSelectedLogo('custom');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        processSvgString(event.target.result as string, file.name.replace('.svg', ''));
      }
    };
    reader.readAsText(file);
  };

  const handlePasteSvg = () => {
    navigator.clipboard.readText().then((text) => {
      if (text.trim().startsWith('<')) {
        processSvgString(text, 'Pasted SVG Render');
      } else {
        alert('Invalid SVG format inside clipboard!');
      }
    }).catch(() => {
      alert('Failed to read from clipboard. Please allow permissions.');
    });
  };

  return (
    <div className="min-h-screen bg-[#060913] text-slate-200 antialiased font-sans p-4 md:p-8 selection:bg-blue-500/30 selection:text-blue-200">
      
      {/* Decorative Background */}
      <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 xl:grid-cols-12 gap-6">
        
        {/* LEFT COMPACT NAVIGATION RAIL */}
        <div className="xl:col-span-1 flex xl:flex-col items-center justify-between xl:justify-start gap-6 p-4 rounded-2xl bg-[#090d1a]/80 border border-slate-800/80 backdrop-blur-md">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-blue-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <Cpu size={20} className="text-white animate-pulse" />
          </div>
          <div className="h-px w-full bg-slate-800/60 hidden xl:block" />
          <div className="flex xl:flex-col gap-4">
            <button className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/30 text-blue-400 shadow-inner">
              <Layers size={18} />
            </button>
            <button className="p-2.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-all">
              <Compass size={18} />
            </button>
            <button className="p-2.5 rounded-xl hover:bg-slate-800 text-slate-400 hover:text-slate-200 transition-all">
              <TermIcon size={18} />
            </button>
          </div>
          <div className="xl:mt-auto text-[10px] font-mono text-slate-600 hidden xl:block uppercase tracking-widest rotate-180 [writing-mode:vertical-lr]">
            SYS_OPERATIONAL
          </div>
        </div>

        {/* CENTER INTERACTIVE CANVAS VIEWPORTS */}
        <div className="xl:col-span-8 flex flex-col gap-6">
          
          {/* Main Visualizer Panel */}
          <div className="relative rounded-2xl bg-[#080c18] border border-slate-800/90 shadow-2xl overflow-hidden flex flex-col group">
            
            {/* Header Status Bar + RECOMMENDED LOGO OPTIONS */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between px-6 py-4 border-b border-slate-800/60 bg-slate-900/20 gap-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <h1 className="text-md font-bold tracking-wider font-mono text-slate-200 uppercase">
                  {currentLogo.name} // Engine View
                </h1>
              </div>

              {/* 3 லோகோ பரிந்துரைகள் மாறும் பட்டன்கள் (Google, Meta, WhatsApp) */}
              <div className="flex bg-slate-900/90 p-1 rounded-xl border border-slate-800/80 gap-1 self-start sm:self-auto z-20">
                {(Object.keys(LOGO_REGISTRY) as LogoKey[]).map((key) => (
                  <button
                    key={key}
                    onClick={() => {
                      setSelectedLogo(key);
                      setActiveNode(null);
                    }}
                    className={`px-3 py-1 text-xs font-mono rounded-lg uppercase tracking-wider transition-all duration-200 ${
                      selectedLogo === key 
                        ? 'bg-blue-600 text-white shadow-md font-bold' 
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                    }`}
                  >
                    {key}
                  </button>
                ))}
                {customLogoSvg && (
                  <button
                    onClick={() => setSelectedLogo('custom')}
                    className={`px-3 py-1 text-xs font-mono rounded-lg uppercase tracking-wider transition-all duration-200 ${
                      selectedLogo === 'custom' 
                        ? 'bg-cyan-600 text-white shadow-md font-bold' 
                        : 'text-purple-400 hover:bg-slate-800/50'
                    }`}
                  >
                    User Custom
                  </button>
                )}
              </div>

              <span className="text-[11px] font-mono font-medium tracking-widest px-2.5 py-1 rounded bg-slate-800/50 border border-slate-700/50 text-slate-400">
                {currentLogo.version}
              </span>
            </div>

            {/* Canvas Body */}
            <div className="flex-1 min-h-[480px] flex items-center justify-center relative p-8 select-none">
              
              {/* Dynamic Blueprint Alignment Grids */}
              <AnimatePresence>
                {gridConstruction && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.15 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f6_1px,transparent_1px),linear-gradient(to_bottom,#3b82f6_1px,transparent_1px)] bg-[size:32px_32px]"
                  />
                )}
              </AnimatePresence>

              {/* Dynamic Zoom Scale Wrapper */}
              <motion.div 
                animate={{ scale: zoomLevel }} 
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
                className="relative flex items-center justify-center w-full max-w-[360px] aspect-square"
              >
                {/* SAFE ZONE BUFFER */}
                <AnimatePresence>
                  {safeZone && (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1.25 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="absolute inset-0 border-2 border-dashed border-cyan-500/40 bg-cyan-500/[0.02] rounded-xl flex items-start justify-start p-2"
                    >
                      <span className="text-[9px] font-mono text-cyan-400 bg-[#060913] px-1 py-0.5 rounded border border-cyan-500/20">
                        1.5X SAFE_MARGIN
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* DYNAMIC LOGO GRAPHICS CONTROLLER */}
                <svg viewBox={currentLogo.viewBox} fill="none" className="w-full h-full drop-shadow-[0_0_35px_rgba(37,211,102,0.1)] relative z-10">
                  <defs>
                    <linearGradient id="meta-grad" x1="0" y1="0" x2="100" y2="0">
                      <stop offset="0%" stopColor="#00F2FE" />
                      <stop offset="100%" stopColor="#0064E0" />
                    </linearGradient>
                    <linearGradient id="wa-grad" x1="0" y1="0" x2="0" y2="100">
                      <stop offset="0%" stopColor="#25D366" />
                      <stop offset="100%" stopColor="#075E54" />
                    </linearGradient>
                  </defs>

                  {/* Math Target Overlay Lines */}
                  {gridConstruction && (
                    <g opacity="0.3" stroke="#3b82f6" strokeWidth="0.25">
                      <line x1="0" y1="50" x2="100" y2="50" strokeDasharray="2 2" />
                      <line x1="50" y1="0" x2="50" y2="100" strokeDasharray="2 2" />
                      <circle cx="50" cy="50" r="35" strokeDasharray="1 3" />
                      <circle cx="50" cy="50" r="45" />
                    </g>
                  )}

                  {/* Rendering standard matrices / Custom user data vector */}
                  <AnimatePresence mode="wait">
                    {selectedLogo === 'google' && (
                      <g key="google-render">
                        <motion.path d="M50 10 C62.3 10 73.4 14.5 82 22 L71 33 C65.5 28 58.4 25.5 50 25.5 C36.5 25.5 25 34.6 21 47 L9 37.7 C16.5 21.2 32 10 50 10 Z" fill="#EA4335" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}/>
                        <motion.path d="M50 90 C32 90 16.5 78.8 9 62.3 L21 53 C25 65.4 36.5 74.5 50 74.5 C58 74.5 65 71.8 70.3 67.3 L82 76.3 C73.7 85 62.5 90 50 90 Z" fill="#34A853" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}/>
                        <motion.path d="M90 50 C90 63.8 85 71.5 82 76.3 L70.3 67.3 C72.5 64 74.5 58.5 74.5 50 L50 50 L50 35.5 L89 35.5 C89.6 40.4 90 44.8 90 50 Z" fill="#4285F4" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}/>
                        <motion.path d="M9 37.7 L21 47 C19.8 50.7 19.8 54.7 21 53 L9 62.3 C6 56 4.5 49 4.5 42 C4.5 35 6 28 9 37.7 Z" fill="#FBBC05" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}/>
                      </g>
                    )}

                    {selectedLogo === 'meta' && (
                      <g key="meta-render">
                        <motion.path
                          d="M30 35 C15 35 10 50 25 65 C40 80 50 50 50 50 C50 50 60 20 75 35 C90 50 85 65 70 65 C55 65 48 53 48 53"
                          stroke="url(#meta-grad)" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"
                          initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} exit={{ opacity: 0 }}
                          transition={{ duration: 1.2 }}
                        />
                      </g>
                    )}

                    {selectedLogo === 'whatsapp' && (
                      <g key="whatsapp-render">
                        {/* WhatsApp Outer Green Circle & Speech Node */}
                        <motion.path 
                          d="M15 85 L22 62 C15 50 15 32 28 20 C42 8 68 8 82 20 C96 34 96 60 82 74 C68 88 45 87 32 80 L15 85 Z" 
                          fill="url(#wa-grad)" 
                          initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }}
                        />
                        {/* Internal Phone Vector Graphic */}
                        <motion.path 
                          d="M38 40 C36 43 40 53 48 60 C55 66 63 67 66 63 L72 57 C74 55 70 51 67 50 L61 54 C58 55 52 48 50 45 L54 41 C55 38 51 34 48 32 L38 40 Z" 
                          fill="#FFFFFF"
                          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
                        />
                      </g>
                    )}

                    {isCustomActive && customLogoSvg && (
                      <g key="custom-render" dangerouslySetInnerHTML={{ __html: customLogoSvg }} />
                    )}
                  </AnimatePresence>

                  {/* MATHEMATICAL ANCHOR DOT VISUALIZER */}
                  {anchorVisualizer && currentLogo.matrix && (
                    <g className="cursor-crosshair">
                      {currentLogo.matrix.map((node) => (
                        <motion.circle
                          key={node.id}
                          cx={node.x}
                          cy={node.y}
                          r={activeNode === node.id ? 4 : 2.5}
                          fill={activeNode === node.id ? "#22D3EE" : "#FFFFFF"}
                          stroke="#3B82F6"
                          strokeWidth={1}
                          whileHover={{ scale: 2 }}
                          onHoverStart={() => setActiveNode(node.id)}
                          onHoverEnd={() => setActiveNode(null)}
                        />
                      ))}
                    </g>
                  )}
                </svg>

                {/* HUD Live Node Tracker Coordinates */}
                <AnimatePresence>
                  {activeNode && currentLogo.matrix[activeNode - 1] && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute bottom-4 bg-[#0a0f1d] border border-cyan-500/30 px-3 py-1.5 rounded-lg shadow-xl text-[11px] font-mono text-cyan-400 z-30 flex items-center gap-2"
                    >
                      <Activity size={12} className="animate-pulse" />
                      <span>NODE_{activeNode}: X({currentLogo.matrix[activeNode - 1].x}) Y({currentLogo.matrix[activeNode - 1].y})</span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>

              {/* Canvas Zoom Slider Control */}
              <div className="absolute bottom-4 right-4 bg-slate-900/80 border border-slate-800 px-3 py-1.5 rounded-xl flex items-center gap-4 shadow-lg backdrop-blur-sm z-20">
                <span className="text-[10px] font-mono text-slate-500 uppercase">Scaling</span>
                <input 
                  type="range" min="0.75" max="1.3" step="0.05" 
                  value={zoomLevel} 
                  onChange={(e) => setZoomLevel(parseFloat(e.target.value))}
                  className="w-20 accent-blue-500 h-1 bg-slate-800 rounded-lg cursor-pointer" 
                />
                <span className="text-[10px] font-mono text-blue-400 font-bold w-8 text-right">
                  {Math.round(zoomLevel * 100)}%
                </span>
              </div>
            </div>
          </div>

          {/* LOWER RUNTIME SPECIFICATION MATRIX DATA BLOCK */}
          <div className="p-6 rounded-2xl bg-[#080c18] border border-slate-800/90 shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xs font-mono uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <SlidersHorizontal size={14} className="text-blue-500" /> Realtime Blueprint Specifications Matrix
              </h2>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left font-mono text-xs">
                <thead>
                  <tr className="border-b border-slate-800/80 text-slate-500 pb-2">
                    <th className="pb-3 font-medium">State Vector</th>
                    <th className="pb-3 font-medium">Coordinate Array</th>
                    <th className="pb-3 font-medium hidden md:table-cell">Math Constraints</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900/60">
                  {currentLogo.matrix.map((row) => (
                    <tr 
                      key={row.id} 
                      className={`group transition-colors ${activeNode === row.id ? 'bg-blue-500/[0.03] text-blue-300' : 'hover:bg-slate-900/40'}`}
                    >
                      <td className="py-3 flex items-center gap-2.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${activeNode === row.id ? 'bg-cyan-400' : 'bg-blue-500/60'}`} />
                        {row.state}
                      </td>
                      <td className="py-3 text-slate-300">
                        [-{row.id}, {row.x}, +{row.y}, 30]
                      </td>
                      <td className="py-3 text-slate-500 hidden md:table-cell">
                        {row.constraint}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* RIGHT CONTROL DASHBOARD & INSTANT INSERTER PANEL */}
        <div className="xl:col-span-3 flex flex-col gap-6">
          
          {/* INSTANT LOGO INSERTER PANEL (புதிய வசதி) */}
          <div className="p-6 rounded-2xl bg-[#080c18] border border-purple-500/20 shadow-xl bg-gradient-to-b from-[#080c18] to-[#0c0d24] space-y-4">
            <div>
              <h3 className="text-xs font-mono uppercase tracking-widest text-cyan-400 flex items-center gap-2">
                <Upload size={14} /> Instant Logo Inserter
              </h3>
              <p className="text-[11px] text-slate-400 mt-1">
                உடனடி லோகோ செருகி: உங்கள் சொந்த SVG குறியீடு அல்லது கோப்பை இங்கே பதிவேற்றலாம்.
              </p>
            </div>

            {/* Hidden Input File Element */}
            <input 
              type="file" 
              ref={fileInputRef} 
              accept=".svg" 
              onChange={handleFileUpload} 
              className="hidden" 
            />

            {/* Actions Blocks */}
            <div className="grid grid-cols-1 gap-2">
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="w-full py-3 px-4 rounded-xl border border-dashed border-slate-700 hover:border-blue-500 bg-slate-900/50 hover:bg-slate-900 transition-all flex flex-col items-center justify-center gap-2 group text-center"
              >
                <Upload size={18} className="text-slate-500 group-hover:text-blue-400 transition-colors" />
                <span className="text-xs font-medium text-slate-300 group-hover:text-white">SVG கோப்பை பதிவேற்றுக</span>
              </button>

              <button 
                onClick={handlePasteSvg}
                className="w-full py-2.5 px-3 rounded-xl bg-gradient-to-r from-blue-600/20 to-indigo-600/20 hover:from-blue-600/30 hover:to-indigo-600/30 border border-blue-500/30 text-blue-300 hover:text-white text-xs font-mono transition-all flex items-center justify-center gap-2"
              >
                <FileCode size={14} />
                <span>Paste SVG Code</span>
              </button>
            </div>
          </div>

          {/* CONTROL SWITCH PANEL CARD */}
          <div className="p-6 rounded-2xl bg-[#080c18] border border-slate-800/90 shadow-xl space-y-6">
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-400 border-b border-slate-800/80 pb-3">
              Render Filters
            </h3>

            {/* Toggle Rows */}
            <div className="flex items-center justify-between">
              <div>
                <label className="text-xs font-semibold text-slate-200 block">Grid Matrix</label>
              </div>
              <button 
                onClick={() => setGridConstruction(!gridConstruction)}
                className={`w-10 h-5 rounded-full p-0.5 transition-colors ${gridConstruction ? 'bg-blue-600' : 'bg-slate-800'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${gridConstruction ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-xs font-semibold text-slate-200 block">Anchor Nodes</label>
              </div>
              <button 
                onClick={() => setAnchorVisualizer(!anchorVisualizer)}
                className={`w-10 h-5 rounded-full p-0.5 transition-colors ${anchorVisualizer ? 'bg-blue-600' : 'bg-slate-800'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${anchorVisualizer ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <label className="text-xs font-semibold text-slate-200 block">Safe Padding</label>
              </div>
              <button 
                onClick={() => setSafeZone(!safeZone)}
                className={`w-10 h-5 rounded-full p-0.5 transition-colors ${safeZone ? 'bg-blue-600' : 'bg-slate-800'}`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform ${safeZone ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>
          </div>

          {/* BRAND SYSTEM PALETTE */}
          <div className="p-6 rounded-2xl bg-[#080c18] border border-slate-800/90 shadow-xl space-y-4 flex-1">
            <h3 className="text-xs font-mono uppercase tracking-widest text-slate-400 border-b border-slate-800/80 pb-3">
              Brand Swatches
            </h3>

            <div className="space-y-2">
              {currentLogo.swatches.map((color) => (
                <div key={color.hex} className="p-2 rounded-xl bg-slate-900/40 border border-slate-800/60 flex items-center justify-between group">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg border border-slate-700 shadow-inner" style={{ backgroundColor: color.hex }} />
                    <div>
                      <div className="text-[11px] font-bold text-slate-200">{color.name}</div>
                      <div className="text-[9px] text-slate-500 font-mono">{color.hex}</div>
                    </div>
                  </div>
                  <button 
                    onClick={() => handleCopy(color.hex)}
                    className="p-1 rounded bg-slate-900 border border-slate-800 text-slate-400 text-[10px]"
                  >
                    {copiedText === color.hex ? <Check size={10} className="text-green-400" /> : <Copy size={10} />}
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
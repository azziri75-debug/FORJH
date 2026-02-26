import React, { useState, useRef, useEffect } from 'react';
import { Check, X, Move } from 'lucide-react';
import { motion } from 'motion/react';

interface Props {
  image: string; // base64
  onCrop: (croppedBase64: string) => void;
  onCancel: () => void;
}

export default function CropView({ image, onCrop, onCancel }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const [cropRect, setCropRect] = useState({ x: 10, y: 30, width: 80, height: 40 }); // percentages
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0, rectX: 0, rectY: 0 });

  const handleTouchStart = (e: React.TouchEvent | React.MouseEvent) => {
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    
    setIsDragging(true);
    setDragStart({ 
      x: clientX, 
      y: clientY, 
      rectX: cropRect.x, 
      rectY: cropRect.y 
    });
  };

  const handleTouchMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    
    const dx = ((clientX - dragStart.x) / containerRef.current.offsetWidth) * 100;
    const dy = ((clientY - dragStart.y) / containerRef.current.offsetHeight) * 100;
    
    setCropRect(prev => ({
      ...prev,
      x: Math.max(0, Math.min(100 - prev.width, dragStart.rectX + dx)),
      y: Math.max(0, Math.min(100 - prev.height, dragStart.rectY + dy))
    }));
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  const handleResize = (dw: number, dh: number) => {
    setCropRect(prev => ({
      ...prev,
      width: Math.max(20, Math.min(100 - prev.x, prev.width + dw)),
      height: Math.max(10, Math.min(100 - prev.y, prev.height + dh))
    }));
  };

  const finalizeCrop = () => {
    const img = new Image();
    img.src = `data:image/jpeg;base64,${image}`;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const realX = (cropRect.x / 100) * img.width;
      const realY = (cropRect.y / 100) * img.height;
      const realW = (cropRect.width / 100) * img.width;
      const realH = (cropRect.height / 100) * img.height;

      canvas.width = realW;
      canvas.height = realH;
      ctx.drawImage(img, realX, realY, realW, realH, 0, 0, realW, realH);
      
      const croppedBase64 = canvas.toDataURL('image/jpeg', 0.9).split(',')[1];
      onCrop(croppedBase64);
    };
  };

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      <div className="p-4 flex justify-between items-center text-white bg-black/50 backdrop-blur-md">
        <button onClick={onCancel} className="p-2 bg-white/10 rounded-full">
          <X size={24} />
        </button>
        <span className="font-bold">문제 영역 선택</span>
        <div className="w-10" />
      </div>

      <div 
        ref={containerRef}
        className="flex-1 relative overflow-hidden bg-slate-900 flex items-center justify-center"
        onMouseMove={handleTouchMove}
        onMouseUp={handleTouchEnd}
        onMouseLeave={handleTouchEnd}
      >
        <img 
          ref={imageRef}
          src={`data:image/jpeg;base64,${image}`} 
          className="max-w-full max-h-full object-contain select-none pointer-events-none"
          alt="Captured"
        />

        {/* Dimmed Overlay */}
        <div className="absolute inset-0 bg-black/60 pointer-events-none">
          <div 
            className="absolute bg-transparent border-2 border-emerald-500 shadow-[0_0_0_9999px_rgba(0,0,0,0.6)]"
            style={{
              left: `${cropRect.x}%`,
              top: `${cropRect.y}%`,
              width: `${cropRect.width}%`,
              height: `${cropRect.height}%`,
              pointerEvents: 'auto'
            }}
            onMouseDown={handleTouchStart}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {/* Resize Handles */}
            <div 
              className="absolute -bottom-2 -right-2 w-6 h-6 bg-emerald-500 rounded-full border-2 border-white flex items-center justify-center"
              onMouseDown={(e) => { e.stopPropagation(); }}
              onTouchStart={(e) => { e.stopPropagation(); }}
            >
              <div className="w-2 h-2 border-r-2 border-b-2 border-white" />
            </div>
            
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <Move className="text-emerald-500/50" size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="p-8 bg-black/80 flex flex-col gap-4">
        <p className="text-white/60 text-center text-sm">
          풀고 싶은 문제 하나만 박스 안에 들어오게 조절해 주세요.
        </p>
        <button
          onClick={finalizeCrop}
          className="w-full py-4 bg-emerald-500 text-white rounded-2xl font-black text-xl flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform"
        >
          <Check size={24} />
          이 문제 풀기
        </button>
      </div>
    </div>
  );
}


import React, { useMemo } from 'react';
import { NODES, WORKFLOW } from '../constants';
import { NodeId } from '../types';

interface Props {
  activeStep: number | null;
}

const ArchitectureDiagram: React.FC<Props> = ({ activeStep }) => {
  const activeWorkflow = useMemo(() => 
    activeStep !== null ? WORKFLOW[activeStep] : null, 
  [activeStep]);

  const getCoordinates = (id: string) => {
    if (id === 'user_staff') return { x: 100, y: 180 };
    const node = NODES.find(n => n.id === id);
    return node ? { x: node.x, y: node.y } : { x: 0, y: 0 };
  };

  const renderNode = (node: typeof NODES[0]) => {
    const isActive = activeWorkflow?.from === node.id || activeWorkflow?.to === node.id;
    const nodeWidth = 380;
    const nodeHeight = 280;
    
    return (
      <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
        {/* Glow and Shadow */}
        <rect x={-nodeWidth/2 - 5} y={-nodeHeight/2 - 5} width={nodeWidth + 10} height={nodeHeight + 10} rx="24" className={`fill-slate-100 transition-opacity duration-500 ${isActive ? 'opacity-80' : 'opacity-30'}`} />
        
        {/* Main Body */}
        <rect
          x={-nodeWidth/2}
          y={-nodeHeight/2}
          width={nodeWidth}
          height={nodeHeight}
          rx="24"
          className={`fill-white stroke-[3px] transition-all duration-500 ${isActive ? 'stroke-blue-600 shadow-2xl scale-[1.02]' : 'stroke-slate-200'}`}
        />

        {/* Header */}
        <rect x={-nodeWidth/2} y={-nodeHeight/2} width={nodeWidth} height="52" rx="24" className={node.color === 'blue' ? 'fill-blue-700' : node.color === 'green' ? 'fill-emerald-700' : 'fill-orange-700'} />
        <rect x={-nodeWidth/2} y={-nodeHeight/2 + 26} width={nodeWidth} height="26" className={node.color === 'blue' ? 'fill-blue-700' : node.color === 'green' ? 'fill-emerald-700' : 'fill-orange-700'} />
        <text y={-nodeHeight/2 + 34} textAnchor="middle" className="fill-white text-[16px] font-black tracking-[0.1em] uppercase">{node.label}</text>

        {/* Dynamic Internal Content */}
        {node.id === 'query_platform' && (
          <g transform="translate(0, 5)">
            {/* HOP Steps Layout */}
            <g transform="translate(-90, 20)">
              <circle r="75" className="fill-blue-50/30 stroke-blue-100 stroke-2 stroke-dasharray-[6,3]" />
              {['意图', '规划', '执行', '输出'].map((m, i) => {
                const angle = (i * 90 - 90) * (Math.PI / 180);
                const x = Math.cos(angle) * 55;
                const y = Math.sin(angle) * 55;
                
                const isStepActive = 
                  (activeStep === 0 && i === 0) || 
                  (activeStep === 1 && i === 0) || 
                  (activeStep === 2 && i === 1) || 
                  (activeStep === 3 && i === 2) || 
                  (activeStep === 4 && i === 3) || 
                  (activeStep === 5 && i === 2);
                  
                return (
                  <g key={i} transform={`translate(${x}, ${y})`}>
                    <circle r="22" className={`fill-white stroke-2 transition-all duration-700 shadow-sm ${isStepActive ? 'stroke-blue-600 fill-blue-50' : 'stroke-slate-200'}`} />
                    <text textAnchor="middle" y="5" className={`text-[11px] font-black ${isStepActive ? 'fill-blue-800' : 'fill-slate-500'}`}>{m}</text>
                    
                    {/* Cloud Call Lines */}
                    {isStepActive && (activeStep === 1 || activeStep === 2) && (
                       <g transform={`translate(${-x}, ${-y})`}>
                          <path 
                            d={`M ${x} ${y} L -400 350`} 
                            className="stroke-blue-400 stroke-[2.5px] opacity-40 animate-flow fill-none"
                          />
                       </g>
                    )}
                  </g>
                );
              })}
              <text textAnchor="middle" y="105" className="fill-blue-700 text-[12px] font-black tracking-tight uppercase italic">HOP 智能中枢控制</text>
            </g>

            {/* Dynamic Lines to Knowledge Base */}
            {/* Step 2: Intent -> KB */}
            {activeStep === 1 && (
              <path 
                d="M -35 -35 Q 0 -60 50 -15" 
                className="stroke-emerald-400 stroke-[3px] fill-none animate-flow" 
                markerEnd="url(#arrow-intent)"
              />
            )}
            {/* Step 5: Output -> KB */}
            {activeStep === 4 && (
              <path 
                d="M -35 75 Q 0 95 60 70" 
                className="stroke-amber-400 stroke-[3px] fill-none animate-flow" 
                markerEnd="url(#arrow-intent)"
              />
            )}

            {/* Knowledge Base Layout */}
            <g transform="translate(90, 10)">
              <defs>
                <linearGradient id="kb-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                   <stop offset="0%" stopColor="#f8fafc" />
                   <stop offset="100%" stopColor="#f1f5f9" />
                </linearGradient>
              </defs>
              <rect x="-70" y="-55" width="140" height="120" rx="24" className="fill-[url(#kb-grad)] stroke-slate-200 stroke-2 shadow-inner" />
              <rect x="-70" y="-55" width="140" height="40" rx="24" className="fill-blue-600/10" />
              
              <foreignObject x="-20" y="-45" width="40" height="40">
                <div className="flex items-center justify-center h-full">
                  <i className="fas fa-book-atlas text-blue-600 text-2xl"></i>
                </div>
              </foreignObject>
              <text textAnchor="middle" y="30" className="fill-slate-800 text-[14px] font-black">业务知识库</text>
              <text textAnchor="middle" y="55" className="fill-slate-400 text-[10px] font-bold tracking-widest uppercase">Semantic RAG</text>
              
              <g transform="translate(0, 85)">
                <circle r="14" className="fill-amber-500/20 stroke-amber-500 stroke-1" />
                <i className="fas fa-key text-amber-500 text-[10px]" style={{ transform: 'translate(-5px, -5px)' }}></i>
                <text x="18" y="4" className="fill-amber-700 text-[9px] font-bold">KMS 内置安全核</text>
              </g>
            </g>
          </g>
        )}

        {node.id === 'ai_base' && (
          <g transform="translate(0, -10)"> {/* 调整内部起始位置，防止整体重叠 */}
            {/* 模型层下移 */}
            <rect x="-165" y="-50" width="330" height="85" rx="20" className="fill-emerald-50/50 stroke-emerald-200 stroke-2" />
            <text x="-150" y="-25" className="fill-emerald-900 text-[12px] font-black tracking-widest uppercase">模型层 · LLM Intelligence</text>
            <g transform="translate(-150, 5)">
              {['Yi-34B', 'ChatGLM', 'Qwen-72B', 'Llama3'].map((m, i) => (
                <g key={i} transform={`translate(${i * 78}, 0)`}>
                  <rect width="72" height="26" rx="8" className="fill-white stroke-emerald-300 shadow-sm" />
                  <text x="36" y="17" textAnchor="middle" className="fill-emerald-700 text-[10px] font-black">{m}</text>
                </g>
              ))}
            </g>
            {/* 算力层下移 */}
            <rect x="-165" y="55" width="330" height="85" rx="20" className="fill-slate-50/50 stroke-slate-200 stroke-2" />
            <text x="-150" y="80" className="fill-slate-700 text-[12px] font-black tracking-widest uppercase">算力层 · GPU Infrastructure</text>
            <g transform={`translate(-145, 105)`}>
              {[0, 1, 2, 3].map(i => (
                <rect key={i} x={i * 78} width="70" height="18" rx="6" className="fill-slate-200" />
              ))}
            </g>
          </g>
        )}

        {node.id === 'local_vault' && (
          <g transform="translate(0, -15)">
            <g transform="translate(-170, -25)">
              {['基金数据', '参保明细', '结算报表', '脱敏沙箱'].map((m, i) => (
                <g key={i} transform={`translate(${(i % 2) * 175}, ${Math.floor(i / 2) * 70})`}>
                  <rect width="165" height="60" rx="18" className="fill-orange-50/50 stroke-orange-200 stroke-2 shadow-sm" />
                  <foreignObject x="15" y="18" width="24" height="24">
                    <i className="fas fa-database text-orange-400 text-lg"></i>
                  </foreignObject>
                  <text x="52" y="38" className="fill-orange-900 text-[14px] font-black">{m}</text>
                </g>
              ))}
            </g>
          </g>
        )}
      </g>
    );
  };

  const renderConnection = (step: typeof WORKFLOW[0], index: number) => {
    const from = getCoordinates(step.from);
    const to = getCoordinates(step.to as any);
    const isActive = activeStep === index;
    
    let flowLabel = "";
    if (index === 1) flowLabel = "意图增强调用";
    if (index === 2) flowLabel = "规划逻辑下行";
    if (index === 3) flowLabel = "密态取数指令";
    if (index === 4) flowLabel = "结果校验交付";
    if (index === 5) flowLabel = "合规结果归档";

    if (step.from === step.to) {
      return (
        <g key={`conn-${index}`}>
          <path d={`M ${from.x + 190} ${from.y} C ${from.x + 290} ${from.y - 150}, ${from.x + 290} ${from.y + 150}, ${from.x + 190} ${from.y + 40}`} 
                className={`fill-none stroke-[4px] transition-all duration-500 ${isActive ? 'stroke-blue-500 animate-flow' : 'stroke-slate-100'}`} />
        </g>
      );
    }
    
    const midX = (from.x + to.x) / 2;
    const midY = (from.y + to.y) / 2;
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const length = Math.sqrt(dx * dx + dy * dy);
    
    const sideOffset = (index === 3 || index === 5) ? 140 : (index === 4 ? -140 : 140);
    const offsetX = (-dy / length) * sideOffset; 
    const offsetY = (dx / length) * sideOffset;

    return (
      <g key={`conn-${index}`}>
        <path d={`M ${from.x} ${from.y} L ${to.x} ${to.y}`} 
              className={`fill-none stroke-[4px] transition-all duration-1000 ${isActive ? 'stroke-blue-600 animate-flow opacity-100' : 'stroke-slate-200 opacity-20'}`} 
              markerEnd={isActive ? "url(#arrow-active)" : "url(#arrow-gray)"} />
        
        {isActive && (
          <g>
            <circle cx={midX} cy={midY} r="22" className="fill-blue-800 shadow-2xl" />
            <text x={midX} y={midY + 6} textAnchor="middle" className="fill-white text-[14px] font-black">{index + 1}</text>
            
            {flowLabel && (
              <g transform={`translate(${midX + offsetX}, ${midY + offsetY})`}>
                <rect x="-85" y="-18" width="170" height="36" rx="18" className="fill-blue-900 shadow-2xl" />
                <text textAnchor="middle" y="5" className="fill-white text-[11px] font-black italic tracking-wider">
                   <tspan className="fill-emerald-400">● </tspan>{flowLabel}
                </text>
              </g>
            )}
          </g>
        )}
      </g>
    );
  };

  return (
    <div className="relative w-full h-full bg-[#fdfdfe] rounded-[2rem] overflow-hidden">
      <svg width="100%" height="100%" viewBox="0 0 1100 750" preserveAspectRatio="xMidYMid meet">
        <defs>
          <marker id="arrow-active" markerWidth="14" markerHeight="14" refX="210" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#1e40af" /></marker>
          <marker id="arrow-gray" markerWidth="14" markerHeight="14" refX="210" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#e2e8f0" /></marker>
          <marker id="arrow-intent" markerWidth="10" markerHeight="10" refX="5" refY="5" orient="auto"><path d="M0,0 L0,10 L10,5 z" fill="#34d399" /></marker>
          <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="5" cy="5" r="2" fill="#f8fafc" /></pattern>
        </defs>

        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* 用户图标 */}
        <g transform="translate(100, 180)">
           <circle r="52" className="fill-blue-50 stroke-blue-200 stroke-2" />
           <foreignObject x="-25" y="-25" width="50" height="50">
             <div className="flex items-center justify-center h-full">
               <i className="fas fa-user-tie text-blue-600 text-4xl"></i>
             </div>
           </foreignObject>
           <rect x="-45" y="60" width="90" height="24" rx="12" className="fill-blue-700 shadow-sm" />
           <text textAnchor="middle" y="76" className="fill-white text-[10px] font-black tracking-widest uppercase">问数申请人</text>
           <path d="M 55 0 L 165 0" className="stroke-slate-300 stroke-2 stroke-dasharray-[4,4]" />
        </g>

        {WORKFLOW.map((step, i) => renderConnection(step, i))}
        {NODES.map(node => renderNode(node))}
      </svg>
      
      {/* 底部描述区域 */}
      {activeStep !== null && (
        <div className="absolute bottom-0 left-0 w-full h-20 bg-slate-900/95 backdrop-blur-xl flex items-center z-30 shadow-2xl border-t border-slate-800 animate-in slide-in-from-bottom-5 duration-1000 divide-x divide-slate-800">
          
          {/* 左侧：Agent 步骤 */}
          <div className="w-1/2 flex items-center px-10 gap-5">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-800 flex items-center justify-center text-white font-black text-xl shadow-xl border border-blue-400/30 shrink-0">
              {activeStep + 1}
            </div>
            <div className="flex flex-col min-w-0">
              <span className="text-white text-base font-black tracking-tight leading-none uppercase">
                <span className="text-blue-400 mr-2">AGENT PROCESS:</span> {WORKFLOW[activeStep].title}
              </span>
              <span className="text-white text-[11px] font-medium max-w-sm line-clamp-1 mt-1.5 opacity-100">
                {WORKFLOW[activeStep].description}
              </span>
            </div>
          </div>

          {/* 右侧：安全保障 */}
          <div className="w-1/2 flex items-center px-10 gap-5">
            <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-amber-500 font-black text-lg border border-slate-700 shrink-0">
              <i className="fas fa-shield-halved"></i>
            </div>
            <div className="flex flex-col min-w-0">
               <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-amber-500 text-[10px] font-black uppercase tracking-[0.2em]">SECURITY POLICY</span>
               </div>
               <p className="text-white text-[11px] font-mono italic truncate opacity-100 leading-none">
                 {WORKFLOW[activeStep].securityNote}
               </p>
            </div>
          </div>

        </div>
      )}
    </div>
  );
};

export default ArchitectureDiagram;

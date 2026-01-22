
import React, { useState } from 'react';
import ArchitectureDiagram from './components/ArchitectureDiagram';
import { WORKFLOW } from './constants';
import { getGeminiIntentReasoning } from './services/geminiService';

const App: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const [geminiOutput, setGeminiOutput] = useState<string | null>(null);
  const [workflowLog, setWorkflowLog] = useState<{title: string, msg: string, type: 'info' | 'security'}[]>([]);

  const addToLog = (title: string, msg: string, type: 'info' | 'security' = 'info') => {
    setWorkflowLog(prev => [{title, msg, type}, ...prev].slice(0, 10));
  };

  const startWorkflow = async (targetQuery: string) => {
    if (isProcessing) return;
    
    setIsProcessing(true);
    setGeminiOutput(null);
    setWorkflowLog([]);
    setActiveStep(0);
    addToLog('系统启动', '正在启动安全准入校验程序，核验当前申请人数字身份...');

    // 动画放慢，循环展示 6 个步骤
    for (let i = 0; i < WORKFLOW.length; i++) {
      setActiveStep(i);
      const step = WORKFLOW[i];
      addToLog(step.title, step.description, i % 2 === 1 ? 'security' : 'info');
      
      // 第 2 步触发云端逻辑推理
      if (i === 1) { 
        const reasoning = await getGeminiIntentReasoning(targetQuery);
        setGeminiOutput(reasoning);
      }
      
      await new Promise(resolve => setTimeout(resolve, 4500));
    }
    
    setIsProcessing(false);
    // 6 步流程播放完毕后，清除 activeStep 结束动画演示
    setActiveStep(null);
    addToLog('流程闭环', '全链路审计日志已同步，本次会话加密隧道已关闭。');
  };

  const handleRunQuery = () => {
    if (!query.trim()) return;
    startWorkflow(query);
  };

  const handleQuickQuery = (text: string) => {
    // 交互第一步：点击卡片，问题进入输入框，由用户手动点击发送按钮
    setQuery("分析" + text);
  };

  const quickQueries = [
    { text: "基金趋势分析", icon: "fa-chart-line" },
    { text: "异地报销占比", icon: "fa-map-location-dot" },
    { text: "异常费用筛查", icon: "fa-user-shield" }
  ];

  return (
    <div className="h-screen bg-[#f8fafc] flex flex-col p-4 space-y-4 overflow-hidden">
      <header className="bg-white px-8 py-3 rounded-[1.5rem] shadow-sm border border-slate-100 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <div className="bg-gradient-to-br from-blue-700 to-indigo-900 w-11 h-11 rounded-2xl flex items-center justify-center text-white text-xl shadow-lg shadow-blue-100">
            <i className="fas fa-shield-halved"></i>
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-800 tracking-tight">重庆医保基金安全密算问数系统</h1>
            <p className="text-slate-400 text-[9px] font-bold uppercase tracking-[0.25em] mt-0.5">Secure Computation Framework · HOP Intelligent Logic</p>
          </div>
        </div>
        <div className="flex gap-6 items-center">
          <div className="flex flex-col items-end">
             <div className="flex items-center gap-2">
               <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
               <span className="text-[10px] font-black text-slate-700 uppercase tracking-widest">HOP Active</span>
             </div>
             <span className="text-[9px] font-bold text-slate-400">Node Cluster: Digital Chongqing</span>
          </div>
          <div className="w-9 h-9 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-300">
            <i className="fas fa-cog"></i>
          </div>
        </div>
      </header>

      <main className="flex flex-col lg:flex-row gap-4 flex-1 min-h-0 overflow-hidden">
        <aside className="lg:w-[340px] flex flex-col gap-4 shrink-0 min-h-0">
          <section className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm shrink-0">
            <div className="relative group mb-4">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleRunQuery()}
                placeholder="请输入业务查询需求..."
                className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-4 focus:ring-blue-100 focus:border-blue-600 outline-none transition-all text-sm font-black pr-12 text-black"
              />
              <button
                onClick={handleRunQuery}
                disabled={isProcessing || !query}
                className="absolute right-1.5 top-1.5 w-9 h-9 bg-blue-600 text-white rounded-xl hover:bg-blue-700 disabled:opacity-30 transition-all flex items-center justify-center shadow-lg"
              >
                <i className={`fas ${isProcessing ? 'fa-spinner fa-spin' : 'fa-paper-plane'} text-xs`}></i>
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {quickQueries.map((q, i) => (
                <button
                  key={i}
                  onClick={() => handleQuickQuery(q.text)}
                  disabled={isProcessing}
                  className="p-2.5 bg-slate-50 border border-slate-100 rounded-xl flex flex-col items-center gap-1 hover:bg-blue-600 hover:border-blue-600 group transition-all disabled:opacity-50"
                >
                  <i className={`fas ${q.icon} text-blue-500 group-hover:text-white text-[10px]`}></i>
                  <span className="text-[8px] font-black text-slate-500 group-hover:text-white truncate w-full text-center tracking-tighter uppercase">{q.text}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="bg-white p-5 rounded-[2rem] border border-slate-100 shadow-sm flex-1 flex flex-col min-h-0 overflow-hidden">
             <div className="flex items-center justify-between mb-3 shrink-0">
                <h3 className="text-[10px] font-black text-blue-600 uppercase tracking-[0.2em] flex items-center gap-2">
                  <i className="fas fa-brain"></i> HOP Execution Plan
                </h3>
             </div>
             <div className="flex-1 overflow-y-auto bg-slate-50 rounded-[1.5rem] p-5 text-[12px] font-mono text-blue-900 leading-relaxed custom-scrollbar border border-slate-200 shadow-inner">
                {geminiOutput ? (
                  <div className="animate-in fade-in slide-in-from-bottom-2 duration-1000">
                    <div className="flex items-center gap-3 mb-4 text-blue-700 font-black border-b border-blue-200 pb-3">
                      <i className="fas fa-microchip text-base"></i>
                      <span className="text-xs tracking-widest uppercase">Logical Path Reasoning</span>
                    </div>
                    <div className="whitespace-pre-wrap opacity-90">{geminiOutput}</div>
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center opacity-40 text-slate-400">
                    <i className="fas fa-terminal text-3xl mb-3"></i>
                    <p className="text-[9px] font-black uppercase tracking-[0.4em]">Awaiting Input...</p>
                  </div>
                )}
             </div>
          </section>

          <section className="bg-white p-4 rounded-[1.5rem] border border-slate-100 shadow-sm h-[120px] flex flex-col shrink-0 overflow-hidden">
            <h3 className="text-[9px] font-black text-slate-400 uppercase mb-2 tracking-widest">
              <i className="fas fa-list-check mr-2"></i> Audit Trace
            </h3>
            <div className="flex-1 overflow-y-auto space-y-1.5 pr-1 custom-scrollbar">
              {workflowLog.map((log, idx) => (
                <div key={idx} className={`px-2.5 py-2 rounded-xl text-[9px] border leading-tight ${log.type === 'security' ? 'bg-amber-50 border-amber-100 text-amber-900' : 'bg-slate-50 border-slate-100 text-slate-600'}`}>
                  <span className="font-black opacity-90">{log.title}: </span>
                  <span className="font-medium">{log.msg}</span>
                </div>
              ))}
              {workflowLog.length === 0 && <div className="text-center py-4 text-slate-300 text-[9px] font-black uppercase">Ready</div>}
            </div>
          </section>
        </aside>

        <section className="flex-1 flex flex-col bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden relative min-h-0">
          <div className="p-5 border-b border-slate-50 flex items-center justify-between shrink-0 bg-white/80 backdrop-blur-md z-20">
            <div className="flex items-center gap-3">
              <i className="fas fa-network-wired text-blue-600 text-base"></i>
              <h3 className="text-xs font-black text-slate-800 tracking-widest uppercase italic">Security Topology View</h3>
            </div>
          </div>
          
          <div className="flex-1 relative min-h-0 overflow-hidden">
            <ArchitectureDiagram activeStep={activeStep} />
          </div>
        </section>
      </main>
    </div>
  );
};

export default App;


import { ArchitectureNode, WorkflowStep } from './types';

export const NODES: ArchitectureNode[] = [
  { 
    id: 'query_platform', 
    label: '智能问数平台', 
    icon: 'fa-microchip-ai', 
    x: 550, 
    y: 180,
    color: 'blue',
    description: '核心AI应用层',
    subModules: ['意图理解HOP', '任务规划HOP', '执行引擎', '结果校验输出', '业务知识库'],
  },
  { 
    id: 'ai_base', 
    label: '数字重庆AI算力底座', 
    icon: 'fa-bolt-lightning', 
    x: 220, 
    y: 520, 
    color: 'green',
    description: '模型+算力',
    subModules: ['LLM模型层', '硬件算力层'],
  },
  { 
    id: 'local_vault', 
    label: '本地医保数仓', 
    icon: 'fa-database', 
    x: 880, 
    y: 520, 
    color: 'orange',
    description: '物理隔离存储',
    subModules: ['医保基金库', '参保明细库', '异地结算库', '本地脱敏库'],
  }
];

export const WORKFLOW: WorkflowStep[] = [
  {
    index: 1,
    title: '安全准入与鉴权',
    description: 'HOP程序初始化，核验申请人权限，调用内置安全模块进行国密级密钥交换。',
    from: 'query_platform',
    to: 'query_platform',
    securityNote: '身份令牌核验 + 内部硬件密钥封装'
  },
  {
    index: 2,
    title: '意图理解与增强',
    description: '调用算力底座理解业务需求，同步检索本地知识库进行语义对齐与增强。',
    from: 'query_platform',
    to: 'ai_base',
    securityNote: 'RAG知识增强，原始提问不出域'
  },
  {
    index: 3,
    title: '密态任务规划',
    description: '云端算力对意图进行原子任务拆解，生成加密的逻辑执行计划。',
    from: 'query_platform',
    to: 'ai_base',
    securityNote: '算力引擎仅见逻辑指令，不见明文数据'
  },
  {
    index: 4,
    title: '指令执行与取数',
    description: 'HOP引擎下发指令至本地TEE环境，在本地医保数仓中执行物理取数。',
    from: 'query_platform',
    to: 'local_vault',
    securityNote: 'TEE硬件隔离 + 指令集签名校验'
  },
  {
    index: 5,
    title: '结果校验与交付',
    description: '检索业务知识库进行逻辑核验，确认结果合规并进行语义美化后交付。',
    from: 'query_platform',
    to: 'user' as any,
    securityNote: '语义合规审计 + 结果级脱敏策略'
  },
  {
    index: 6,
    title: '合规归档入库',
    description: '将最终问数结果与执行日志入库本地数仓，实现审计全链路闭环。',
    from: 'query_platform',
    to: 'local_vault',
    securityNote: '本地临时密态存储，云端不留痕'
  }
];

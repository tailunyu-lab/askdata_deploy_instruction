
export type NodeId = 
  | 'user' 
  | 'query_platform' 
  | 'ai_base' 
  | 'local_vault';

export interface ArchitectureNode {
  id: NodeId;
  label: string;
  icon: string;
  x: number;
  y: number;
  description: string;
  subModules: string[];
  color: string;
}

export interface WorkflowStep {
  index: number;
  title: string;
  description: string;
  from: NodeId;
  to: NodeId;
  securityNote: string;
}

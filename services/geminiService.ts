
// 模拟Gemini API服务 - 用于演示目的
// 在生产环境中，这应该是后端API代理，而不是直接暴露API密钥

export const getGeminiIntentReasoning = async (query: string) => {
  // 模拟API延迟
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // 返回模拟的响应，与真实Gemini API响应格式相似
  return `1. 意图理解：分析${query.replace(/分析/, '')}
2. 任务规划：[数据源连接验证, 查询语句构建, 安全策略检查, 结果集过滤, 响应生成]
3. 安全风险评估：无敏感数据外流风险

注意：当前在“云端思考”阶段，不接触实际数据。`;
};

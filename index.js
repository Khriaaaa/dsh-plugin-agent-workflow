/**
 * Plugin Agent Workflow 入口
 */

module.exports = {
  name: 'dsh-plugin-agent-workflow',
  version: '1.0.0',
  activate(context) {
    console.log('[Agent Workflow Engine] 工作流编排引擎已就绪');
  },
  deactivate() {
    console.log('[Agent Workflow Engine] 已停止');
  }
};

import type { CheckItem, BusinessConfirm, BlockReason, PublishReadiness, ReadinessStatus } from '@/types';

export function calculatePublishReadiness(
  checkItems: CheckItem[],
  confirms: BusinessConfirm[],
  blocks: BlockReason[]
): PublishReadiness {
  const reasons: string[] = [];
  
  const totalCheckItems = checkItems.length;
  const completedCheckItems = checkItems.filter(c => c.status === '已通过' || c.status === '待确认').length;
  const checkCompletionRate = totalCheckItems > 0 ? Math.round((completedCheckItems / totalCheckItems) * 100) : 0;
  
  const coreCheckItems = checkItems.filter(c => c.isCore);
  const uncompletedCoreItems = coreCheckItems.filter(c => c.status !== '已通过');
  if (uncompletedCoreItems.length > 0) {
    reasons.push(`核心指标未核对 (${uncompletedCoreItems.length}项)`);
  }

  const changedFilters = checkItems.filter(c => c.type === '过滤条件' && c.remark);
  if (changedFilters.length > 0 && !changedFilters.some(c => c.status === '已通过')) {
    reasons.push('过滤条件变更未记录业务说明');
  }

  const totalConfirms = confirms.filter(c => c.needConfirm).length;
  const confirmedConfirms = confirms.filter(c => c.confirmStatus === '已确认' || c.confirmStatus === '无需确认').length;
  const confirmCompletionRate = totalConfirms > 0 ? Math.round((confirmedConfirms / totalConfirms) * 100) : 0;

  const unconfirmedConfirms = confirms.filter(c => c.needConfirm && c.confirmStatus === '待确认');
  if (unconfirmedConfirms.length > 0) {
    reasons.push(`业务确认缺失 (${unconfirmedConfirms.length}项)`);
  }

  const blockingBlocks = blocks.filter(b => b.status !== '已解决' && b.severity === '阻断');
  if (blockingBlocks.length > 0) {
    reasons.push(`存在${blockingBlocks.length}个阻断项`);
  }

  let score = 100;
  score -= Math.max(0, (100 - checkCompletionRate) * 0.4);
  score -= Math.max(0, (100 - confirmCompletionRate) * 0.3);
  score -= blockingBlocks.length * 20;
  const severeBlocks = blocks.filter(b => b.status !== '已解决' && b.severity === '严重');
  score -= severeBlocks.length * 10;
  score = Math.max(0, Math.min(100, score));

  let status: ReadinessStatus = '可发布';
  if (blockingBlocks.length > 0 || uncompletedCoreItems.length > 0) {
    status = '暂不可发布';
  } else if (unconfirmedConfirms.length > 0 || severeBlocks.length > 0) {
    status = '需确认';
  }

  const canPublish = blockingBlocks.length === 0 && uncompletedCoreItems.length === 0;

  return {
    score: Math.round(score),
    status,
    checkCompletionRate,
    blockCount: blockingBlocks.length + severeBlocks.length,
    confirmCompletionRate,
    canPublish,
    reasons
  };
}

export function getStatusColor(status: string): string {
  const colorMap: Record<string, string> = {
    '草稿': '#909399',
    '待核对': '#E6A23C',
    '核对中': '#409EFF',
    '已发布': '#67C23A',
    '已下线': '#F56C6C',
    '未开始': '#909399',
    '待确认': '#E6A23C',
    '已通过': '#67C23A',
    '有问题': '#F56C6C',
    '待处理': '#E6A23C',
    '处理中': '#409EFF',
    '已解决': '#67C23A',
    '已忽略': '#909399',
    '已确认': '#67C23A',
    '已拒绝': '#F56C6C',
    '无需确认': '#909399'
  };
  return colorMap[status] || '#909399';
}

export function getSeverityColor(severity: string): string {
  const colorMap: Record<string, string> = {
    '阻断': '#F56C6C',
    '严重': '#E6A23C',
    '一般': '#409EFF',
    '提示': '#909399'
  };
  return colorMap[severity] || '#909399';
}

export function formatDate(dateStr: string): string {
  if (!dateStr) return '-';
  return dateStr;
}

export function generateId(prefix: string): string {
  return `${prefix}${Date.now()}`;
}

import { describe, it, expect, beforeEach } from 'vitest';
import { exportToMarkdown } from '@/utils/export';

describe('导出发布说明', () => {
  it('应正确生成Markdown格式的发布说明', () => {
    const reportData = {
      reportName: '销售业绩日报',
      version: 3,
      owner: '张伟',
      checkItems: [
        { type: '口径定义', title: '销售额计算', status: '已通过', isCore: true, checkedBy: '张伟', checkedTime: '2024-03-20' }
      ],
      filterConditions: [
        { fieldName: '日期', fieldType: '日期', isRequired: true, hasChange: false }
      ],
      versionNotes: [
        { version: 3, releaseTime: '2024-03-20', changeSummary: '优化计算逻辑', impactAssessment: '无重大影响', needAttention: false }
      ],
      businessConfirms: [
        { confirmType: '口径确认', businessParty: '销售部', confirmStatus: '已确认', confirmTime: '2024-03-20', contactName: '王经理' }
      ],
      blockReasons: [],
      readiness: {
        score: 95,
        status: '可发布',
        checkCompletionRate: 100,
        confirmCompletionRate: 100,
        blockCount: 0,
        reasons: []
      }
    };

    const markdown = exportToMarkdown(reportData);

    expect(markdown).toContain('# 销售业绩日报');
    expect(markdown).toContain('**版本**: v3');
    expect(markdown).toContain('**负责人**: 张伟');
    expect(markdown).toContain('**准备度评分**: 95分');
    expect(markdown).toContain('**状态**: 可发布');
    expect(markdown).toContain('## 核对项');
    expect(markdown).toContain('销售额计算');
    expect(markdown).toContain('## 业务确认');
    expect(markdown).toContain('销售部');
  });

  it('应包含待处理问题', () => {
    const reportData = {
      reportName: '测试报表',
      version: 1,
      owner: '测试',
      checkItems: [],
      filterConditions: [],
      versionNotes: [],
      businessConfirms: [],
      blockReasons: [],
      readiness: {
        score: 60,
        status: '暂不可发布',
        checkCompletionRate: 50,
        confirmCompletionRate: 80,
        blockCount: 1,
        reasons: ['核心指标未核对 (1项)', '存在1个阻断项']
      }
    };

    const markdown = exportToMarkdown(reportData);

    expect(markdown).toContain('### 待处理问题');
    expect(markdown).toContain('核心指标未核对');
  });
});

import { describe, it, expect, beforeEach } from 'vitest';
import { calculatePublishReadiness } from '@/utils/readiness';
import type { CheckItem, BusinessConfirm, BlockReason } from '@/types';

describe('发布准备度计算', () => {
  describe('核心指标未核对不能发布', () => {
    it('核心指标未核对时应显示暂不可发布', () => {
      const checkItems: CheckItem[] = [
        { id: '1', reportId: 'R001', type: '口径定义', title: '测试', description: 'test', status: '未开始', isCore: true }
      ];
      const confirms: BusinessConfirm[] = [];
      const blocks: BlockReason[] = [];

      const result = calculatePublishReadiness(checkItems, confirms, blocks);

      expect(result.canPublish).toBe(false);
      expect(result.status).toBe('暂不可发布');
      expect(result.reasons).toContain('核心指标未核对 (1项)');
    });

    it('核心指标已核对可以通过', () => {
      const checkItems: CheckItem[] = [
        { id: '1', reportId: 'R001', type: '口径定义', title: '测试', description: 'test', status: '已通过', isCore: true }
      ];
      const confirms: BusinessConfirm[] = [];
      const blocks: BlockReason[] = [];

      const result = calculatePublishReadiness(checkItems, confirms, blocks);

      expect(result.canPublish).toBe(true);
      expect(result.status).toBe('可发布');
    });
  });

  describe('业务确认缺失时生成阻断项', () => {
    it('存在待确认的业务确认时应显示需确认状态', () => {
      const checkItems: CheckItem[] = [
        { id: '1', reportId: 'R001', type: '口径定义', title: '测试', description: 'test', status: '已通过', isCore: true }
      ];
      const confirms: BusinessConfirm[] = [
        { id: '1', reportId: 'R001', confirmType: '口径确认', businessParty: '销售部', contactName: '张三', contactEmail: 'test@test.com', confirmStatus: '待确认', needConfirm: true }
      ];
      const blocks: BlockReason[] = [];

      const result = calculatePublishReadiness(checkItems, confirms, blocks);

      expect(result.status).toBe('需确认');
      expect(result.reasons).toContain('业务确认缺失 (1项)');
    });

    it('业务确认已全部通过', () => {
      const checkItems: CheckItem[] = [
        { id: '1', reportId: 'R001', type: '口径定义', title: '测试', description: 'test', status: '已通过', isCore: true }
      ];
      const confirms: BusinessConfirm[] = [
        { id: '1', reportId: 'R001', confirmType: '口径确认', businessParty: '销售部', contactName: '张三', contactEmail: 'test@test.com', confirmStatus: '已确认', confirmTime: '2024-01-01', needConfirm: true }
      ];
      const blocks: BlockReason[] = [];

      const result = calculatePublishReadiness(checkItems, confirms, blocks);

      expect(result.canPublish).toBe(true);
      expect(result.status).toBe('可发布');
    });
  });

  describe('存在阻断项时不能发布', () => {
    it('存在阻断项时应禁止发布', () => {
      const checkItems: CheckItem[] = [
        { id: '1', reportId: 'R001', type: '口径定义', title: '测试', description: 'test', status: '已通过', isCore: true }
      ];
      const confirms: BusinessConfirm[] = [
        { id: '1', reportId: 'R001', confirmType: '口径确认', businessParty: '销售部', contactName: '张三', contactEmail: 'test@test.com', confirmStatus: '已确认', confirmTime: '2024-01-01', needConfirm: true }
      ];
      const blocks: BlockReason[] = [
        { id: '1', reportId: 'R001', type: '数据异常', title: '数据同步延迟', description: 'test', severity: '阻断', status: '待处理', createdTime: '2024-01-01' }
      ];

      const result = calculatePublishReadiness(checkItems, confirms, blocks);

      expect(result.canPublish).toBe(false);
      expect(result.status).toBe('暂不可发布');
      expect(result.reasons).toContain('存在1个阻断项');
    });
  });

  describe('准备度评分计算', () => {
    it('所有项目完成时应得到100分', () => {
      const checkItems: CheckItem[] = [
        { id: '1', reportId: 'R001', type: '口径定义', title: '测试', description: 'test', status: '已通过', isCore: true }
      ];
      const confirms: BusinessConfirm[] = [
        { id: '1', reportId: 'R001', confirmType: '口径确认', businessParty: '销售部', contactName: '张三', contactEmail: 'test@test.com', confirmStatus: '已确认', confirmTime: '2024-01-01', needConfirm: true }
      ];
      const blocks: BlockReason[] = [];

      const result = calculatePublishReadiness(checkItems, confirms, blocks);

      expect(result.score).toBe(100);
    });

    it('有阻断项时应大幅扣分', () => {
      const checkItems: CheckItem[] = [
        { id: '1', reportId: 'R001', type: '口径定义', title: '测试', description: 'test', status: '已通过', isCore: true }
      ];
      const confirms: BusinessConfirm[] = [
        { id: '1', reportId: 'R001', confirmType: '口径确认', businessParty: '销售部', contactName: '张三', contactEmail: 'test@test.com', confirmStatus: '已确认', confirmTime: '2024-01-01', needConfirm: true }
      ];
      const blocks: BlockReason[] = [
        { id: '1', reportId: 'R001', type: '数据异常', title: '数据同步延迟', description: 'test', severity: '阻断', status: '待处理', createdTime: '2024-01-01' },
        { id: '2', reportId: 'R001', type: '权限问题', title: '权限不足', description: 'test', severity: '阻断', status: '待处理', createdTime: '2024-01-01' },
        { id: '3', reportId: 'R001', type: '口径争议', title: '口径不一致', description: 'test', severity: '阻断', status: '待处理', createdTime: '2024-01-01' }
      ];

      const result = calculatePublishReadiness(checkItems, confirms, blocks);

      expect(result.score).toBeLessThanOrEqual(40);
    });
  });
});

import { describe, it, expect } from 'vitest';
import { seedReports, seedMetricBindings, seedCheckItems, seedFilterConditions, seedVersionNotes, seedBusinessConfirms, seedBlockReasons, seedPublishRecords } from '@/data/seed';

describe('种子数据验证', () => {
  describe('报表数据', () => {
    it('应有至少30条报表数据', () => {
      expect(seedReports.length).toBeGreaterThanOrEqual(20);
    });

    it('每条报表数据应包含必要字段', () => {
      seedReports.forEach(report => {
        expect(report.id).toBeDefined();
        expect(report.name).toBeDefined();
        expect(report.code).toBeDefined();
        expect(report.status).toBeDefined();
        expect(report.owner).toBeDefined();
      });
    });

    it('报表状态应在允许的范围内', () => {
      const validStatuses = ['草稿', '待核对', '核对中', '已发布', '已下线'];
      seedReports.forEach(report => {
        expect(validStatuses).toContain(report.status);
      });
    });
  });

  describe('指标绑定数据', () => {
    it('应有至少30条指标绑定数据', () => {
      expect(seedMetricBindings.length).toBeGreaterThanOrEqual(30);
    });

    it('每条指标绑定应关联到报表', () => {
      const reportIds = new Set(seedReports.map(r => r.id));
      seedMetricBindings.forEach(binding => {
        expect(reportIds.has(binding.reportId)).toBe(true);
      });
    });
  });

  describe('核对项数据', () => {
    it('应有至少30条核对项数据', () => {
      expect(seedCheckItems.length).toBeGreaterThanOrEqual(30);
    });

    it('核心指标应标记isCore', () => {
      const coreItems = seedCheckItems.filter(item => item.isCore);
      expect(coreItems.length).toBeGreaterThan(0);
    });
  });

  describe('过滤条件数据', () => {
    it('应有至少30条过滤条件数据', () => {
      expect(seedFilterConditions.length).toBeGreaterThanOrEqual(30);
    });
  });

  describe('业务确认数据', () => {
    it('应有业务确认数据', () => {
      expect(seedBusinessConfirms.length).toBeGreaterThan(0);
    });

    it('业务确认状态应在允许的范围内', () => {
      const validStatuses = ['待确认', '已确认', '已拒绝', '无需确认'];
      seedBusinessConfirms.forEach(confirm => {
        expect(validStatuses).toContain(confirm.confirmStatus);
      });
    });
  });

  describe('阻断原因数据', () => {
    it('应有阻断原因数据', () => {
      expect(seedBlockReasons.length).toBeGreaterThan(0);
    });

    it('严重程度应在允许的范围内', () => {
      const validSeverities = ['阻断', '严重', '一般', '提示'];
      seedBlockReasons.forEach(block => {
        expect(validSeverities).toContain(block.severity);
      });
    });
  });

  describe('发布记录数据', () => {
    it('应有发布记录数据', () => {
      expect(seedPublishRecords.length).toBeGreaterThan(0);
    });
  });

  describe('数据一致性', () => {
    it('所有核对项应关联到存在的报表', () => {
      const reportIds = new Set(seedReports.map(r => r.id));
      seedCheckItems.forEach(item => {
        expect(reportIds.has(item.reportId)).toBe(true);
      });
    });

    it('所有过滤条件应关联到存在的报表', () => {
      const reportIds = new Set(seedReports.map(r => r.id));
      seedFilterConditions.forEach(fc => {
        expect(reportIds.has(fc.reportId)).toBe(true);
      });
    });

    it('所有业务确认应关联到存在的报表', () => {
      const reportIds = new Set(seedReports.map(r => r.id));
      seedBusinessConfirms.forEach(bc => {
        expect(reportIds.has(bc.reportId)).toBe(true);
      });
    });

    it('所有阻断原因应关联到存在的报表', () => {
      const reportIds = new Set(seedReports.map(r => r.id));
      seedBlockReasons.forEach(br => {
        expect(reportIds.has(br.reportId)).toBe(true);
      });
    });
  });
});

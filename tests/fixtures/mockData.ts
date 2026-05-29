import type { CheckItem, BusinessConfirm, BlockReason } from '@/types';

export function createMockCheckItem(overrides: Partial<CheckItem> = {}): CheckItem {
  return {
    id: 'CI001',
    reportId: 'R001',
    type: '口径定义',
    title: '测试核对项',
    description: '测试描述',
    status: '未开始',
    isCore: false,
    ...overrides
  };
}

export function createMockBusinessConfirm(overrides: Partial<BusinessConfirm> = {}): BusinessConfirm {
  return {
    id: 'BC001',
    reportId: 'R001',
    confirmType: '口径确认',
    businessParty: '销售部',
    contactName: '张三',
    contactEmail: 'test@test.com',
    confirmStatus: '待确认',
    needConfirm: true,
    ...overrides
  };
}

export function createMockBlockReason(overrides: Partial<BlockReason> = {}): BlockReason {
  return {
    id: 'BR001',
    reportId: 'R001',
    type: '数据异常',
    title: '测试阻断',
    description: '测试描述',
    severity: '阻断',
    status: '待处理',
    createdTime: '2024-01-01',
    ...overrides
  };
}

export function clearLocalStorage() {
  localStorage.clear();
}

export function setLocalStorageItem(key: string, value: any) {
  localStorage.setItem(key, JSON.stringify(value));
}

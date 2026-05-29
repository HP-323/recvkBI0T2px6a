import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import type { Report, MetricBinding, CheckItem, FilterCondition, VersionNote, BusinessConfirm, BlockReason, PublishRecord, PublishReadiness } from '@/types';
import { initialData } from '@/data/seed';
import { calculatePublishReadiness } from '@/utils/readiness';
import type { StorageData } from './types';

export const useReportStore = defineStore('report', () => {
  const reports = ref<Report[]>([]);
  const metricBindings = ref<MetricBinding[]>([]);
  const checkItems = ref<CheckItem[]>([]);
  const filterConditions = ref<FilterCondition[]>([]);
  const versionNotes = ref<VersionNote[]>([]);
  const businessConfirms = ref<BusinessConfirm[]>([]);
  const blockReasons = ref<BlockReason[]>([]);
  const publishRecords = ref<PublishRecord[]>([]);

  const STORAGE_KEY = 'report_checklist_data';

  function loadFromStorage() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const data: StorageData = JSON.parse(stored);
      reports.value = data.reports || [];
      metricBindings.value = data.metricBindings || [];
      checkItems.value = data.checkItems || [];
      filterConditions.value = data.filterConditions || [];
      versionNotes.value = data.versionNotes || [];
      businessConfirms.value = data.businessConfirms || [];
      blockReasons.value = data.blockReasons || [];
      publishRecords.value = data.publishRecords || [];
    } else {
      initializeData();
    }
  }

  function saveToStorage() {
    const data: StorageData = {
      reports: reports.value,
      metricBindings: metricBindings.value,
      checkItems: checkItems.value,
      filterConditions: filterConditions.value,
      versionNotes: versionNotes.value,
      businessConfirms: businessConfirms.value,
      blockReasons: blockReasons.value,
      publishRecords: publishRecords.value
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function initializeData() {
    reports.value = [...initialData.reports];
    metricBindings.value = [...initialData.metricBindings];
    checkItems.value = [...initialData.checkItems];
    filterConditions.value = [...initialData.filterConditions];
    versionNotes.value = [...initialData.versionNotes];
    businessConfirms.value = [...initialData.businessConfirms];
    blockReasons.value = [...initialData.blockReasons];
    publishRecords.value = [...initialData.publishRecords];
    saveToStorage();
  }

  function resetData() {
    localStorage.removeItem(STORAGE_KEY);
    initializeData();
  }

  const activeReports = computed(() => 
    reports.value.filter(r => r.status !== '已下线')
  );

  const pendingCheckReports = computed(() =>
    reports.value.filter(r => r.status === '待核对' || r.status === '核对中')
  );

  function getReportById(id: string) {
    return reports.value.find(r => r.id === id);
  }

  function getMetricsByReportId(reportId: string) {
    return metricBindings.value.filter(m => m.reportId === reportId);
  }

  function getCheckItemsByReportId(reportId: string) {
    return checkItems.value.filter(c => c.reportId === reportId);
  }

  function getFilterConditionsByReportId(reportId: string) {
    return filterConditions.value.filter(f => f.reportId === reportId);
  }

  function getVersionNotesByReportId(reportId: string) {
    return versionNotes.value.filter(v => v.reportId === reportId).sort((a, b) => b.version - a.version);
  }

  function getBusinessConfirmsByReportId(reportId: string) {
    return businessConfirms.value.filter(b => b.reportId === reportId);
  }

  function getBlockReasonsByReportId(reportId: string) {
    return blockReasons.value.filter(b => b.reportId === reportId);
  }

  function getPublishReadinessByReportId(reportId: string): PublishReadiness {
    const reportCheckItems = getCheckItemsByReportId(reportId);
    const reportConfirms = getBusinessConfirmsByReportId(reportId);
    const blocks = getBlockReasonsByReportId(reportId);
    return calculatePublishReadiness(reportCheckItems, reportConfirms, blocks);
  }

  function updateReportStatus(reportId: string, status: Report['status']) {
    const report = reports.value.find(r => r.id === reportId);
    if (report) {
      report.status = status;
      report.updateTime = new Date().toLocaleString('zh-CN');
      if (status === '已发布') {
        report.publishTime = new Date().toLocaleString('zh-CN');
      }
      saveToStorage();
    }
  }

  function updateCheckItem(checkItemId: string, updates: Partial<CheckItem>) {
    const item = checkItems.value.find(c => c.id === checkItemId);
    if (item) {
      Object.assign(item, updates);
      item.checkedTime = new Date().toLocaleString('zh-CN');
      saveToStorage();
    }
  }

  function addCheckItem(item: Omit<CheckItem, 'id'>) {
    const id = 'CI' + String(checkItems.value.length + 1).padStart(3, '0');
    checkItems.value.push({ ...item, id });
    saveToStorage();
  }

  function updateFilterCondition(conditionId: string, updates: Partial<FilterCondition>) {
    const condition = filterConditions.value.find(f => f.id === conditionId);
    if (condition) {
      Object.assign(condition, updates);
      condition.changedTime = new Date().toLocaleString('zh-CN');
      saveToStorage();
    }
  }

  function updateBusinessConfirm(confirmId: string, updates: Partial<BusinessConfirm>) {
    const confirm = businessConfirms.value.find(b => b.id === confirmId);
    if (confirm) {
      Object.assign(confirm, updates);
      confirm.confirmTime = new Date().toLocaleString('zh-CN');
      saveToStorage();
    }
  }

  function addBusinessConfirm(confirm: Omit<BusinessConfirm, 'id'>) {
    const id = 'BC' + String(businessConfirms.value.length + 1).padStart(3, '0');
    businessConfirms.value.push({ ...confirm, id });
    saveToStorage();
  }

  function updateBlockReason(blockId: string, updates: Partial<BlockReason>) {
    const block = blockReasons.value.find(b => b.id === blockId);
    if (block) {
      Object.assign(block, updates);
      if (updates.status === '已解决') {
        block.resolvedTime = new Date().toLocaleString('zh-CN');
      }
      saveToStorage();
    }
  }

  function addBlockReason(block: Omit<BlockReason, 'id'>) {
    const id = 'BR' + String(blockReasons.value.length + 1).padStart(3, '0');
    blockReasons.value.push({ ...block, id });
    saveToStorage();
  }

  function publishReport(reportId: string, publisher: string, note?: string) {
    const report = reports.value.find(r => r.id === reportId);
    if (!report) return;

    const readiness = getPublishReadinessByReportId(reportId);
    const publishRecord: PublishRecord = {
      id: 'PR' + String(publishRecords.value.length + 1).padStart(3, '0'),
      reportId,
      reportName: report.name,
      version: report.version,
      publishTime: new Date().toLocaleString('zh-CN'),
      publisher,
      publishType: report.status === '草稿' ? '首次发布' : '版本更新',
      readinessScore: readiness.score,
      readinessStatus: readiness.status,
      checkCompletionRate: readiness.checkCompletionRate,
      blockCount: readiness.blockCount,
      confirmCompletionRate: readiness.confirmCompletionRate,
      publishNote: note
    };

    publishRecords.value.push(publishRecord);
    updateReportStatus(reportId, '已发布');
  }

  return {
    reports,
    metricBindings,
    checkItems,
    filterConditions,
    versionNotes,
    businessConfirms,
    blockReasons,
    publishRecords,
    activeReports,
    pendingCheckReports,
    loadFromStorage,
    saveToStorage,
    initializeData,
    resetData,
    getReportById,
    getMetricsByReportId,
    getCheckItemsByReportId,
    getFilterConditionsByReportId,
    getVersionNotesByReportId,
    getBusinessConfirmsByReportId,
    getBlockReasonsByReportId,
    getPublishReadinessByReportId,
    updateReportStatus,
    updateCheckItem,
    addCheckItem,
    updateFilterCondition,
    updateBusinessConfirm,
    addBusinessConfirm,
    updateBlockReason,
    addBlockReason,
    publishReport
  };
});

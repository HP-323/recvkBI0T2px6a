import type { Report, MetricBinding, CheckItem, FilterCondition, VersionNote, BusinessConfirm, BlockReason, PublishRecord } from '@/types';

export interface StorageData {
  reports: Report[];
  metricBindings: MetricBinding[];
  checkItems: CheckItem[];
  filterConditions: FilterCondition[];
  versionNotes: VersionNote[];
  businessConfirms: BusinessConfirm[];
  blockReasons: BlockReason[];
  publishRecords: PublishRecord[];
}

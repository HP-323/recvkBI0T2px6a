export interface Report {
  id: string;
  name: string;
  code: string;
  description: string;
  owner: string;
  ownerDept: string;
  category: ReportCategory;
  status: ReportStatus;
  createTime: string;
  updateTime: string;
  publishTime?: string;
  version: number;
}

export type ReportCategory = 
  | '运营分析'
  | '财务分析'
  | '销售分析'
  | '用户分析'
  | '供应链'
  | '人力资源'
  | '其他';

export type ReportStatus = 
  | '草稿'
  | '待核对'
  | '核对中'
  | '已发布'
  | '已下线';

export interface MetricBinding {
  id: string;
  reportId: string;
  metricId: string;
  metricName: string;
  metricFormula: string;
  dataSource: string;
  updateFrequency: UpdateFrequency;
}

export type UpdateFrequency = 
  | '实时'
  | '每日'
  | '每周'
  | '每月'
  | '每季度'
  | '每年';

export interface CheckItem {
  id: string;
  reportId: string;
  type: CheckItemType;
  title: string;
  description: string;
  status: CheckItemStatus;
  isCore: boolean;
  checkedBy?: string;
  checkedTime?: string;
  remark?: string;
}

export type CheckItemType = 
  | '口径定义'
  | '数据来源'
  | '计算逻辑'
  | '阈值设置'
  | '权限配置'
  | '时间范围'
  | '过滤条件'
  | '其他';

export type CheckItemStatus = 
  | '未开始'
  | '待确认'
  | '已通过'
  | '有问题';

export interface FilterCondition {
  id: string;
  reportId: string;
  fieldName: string;
  fieldType: FilterFieldType;
  defaultValue?: string;
  allowedValues?: string[];
  isRequired: boolean;
  hasChange: boolean;
  changeReason?: string;
  changedTime?: string;
  changedBy?: string;
}

export type FilterFieldType = 
  | '日期'
  | '日期范围'
  | '字符串'
  | '数值'
  | '下拉单选'
  | '下拉多选';

export interface VersionNote {
  id: string;
  reportId: string;
  version: number;
  releaseTime: string;
  changes: VersionChange[];
  changeSummary: string;
  impactAssessment: string;
  needAttention: boolean;
  attentionReason?: string;
}

export interface VersionChange {
  type: ChangeType;
  description: string;
  affectedMetrics?: string[];
}

export type ChangeType = 
  | '口径调整'
  | '维度新增'
  | '维度删除'
  | '数据源变更'
  | '计算逻辑变更'
  | '过滤条件变更'
  | '其他';

export interface BusinessConfirm {
  id: string;
  reportId: string;
  confirmType: ConfirmType;
  businessParty: string;
  contactName: string;
  contactEmail: string;
  confirmStatus: ConfirmStatus;
  confirmTime?: string;
  confirmRemark?: string;
  needConfirm: boolean;
}

export type ConfirmType = 
  | '口径确认'
  | '权限确认'
  | '过滤条件确认'
  | '发布确认';

export type ConfirmStatus = 
  | '待确认'
  | '已确认'
  | '已拒绝'
  | '无需确认';

export interface BlockReason {
  id: string;
  reportId: string;
  type: BlockType;
  title: string;
  description: string;
  severity: BlockSeverity;
  status: BlockStatus;
  createdTime: string;
  resolvedTime?: string;
  resolver?: string;
  resolution?: string;
}

export type BlockType = 
  | '核对未完成'
  | '确认缺失'
  | '数据异常'
  | '权限问题'
  | '口径争议'
  | '其他';

export type BlockSeverity = 
  | '阻断'
  | '严重'
  | '一般'
  | '提示';

export type BlockStatus = 
  | '待处理'
  | '处理中'
  | '已解决'
  | '已忽略';

export interface PublishRecord {
  id: string;
  reportId: string;
  reportName: string;
  version: number;
  publishTime: string;
  publisher: string;
  publishType: PublishType;
  readinessScore: number;
  readinessStatus: ReadinessStatus;
  checkCompletionRate: number;
  blockCount: number;
  confirmCompletionRate: number;
  publishNote?: string;
}

export type PublishType = 
  | '首次发布'
  | '版本更新'
  | '重新发布';

export type ReadinessStatus = 
  | '可发布'
  | '需确认'
  | '暂不可发布';

export interface PublishReadiness {
  score: number;
  status: ReadinessStatus;
  checkCompletionRate: number;
  blockCount: number;
  confirmCompletionRate: number;
  canPublish: boolean;
  reasons: string[];
}

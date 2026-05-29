<template>
  <div class="dashboard">
    <div class="dashboard-header">
      <h1 class="page-title">报表发布口径核对清单</h1>
      <div class="header-actions">
        <n-button @click="handleReset">重置数据</n-button>
      </div>
    </div>

    <n-grid :cols="4" :x-gap="20" :y-gap="20" class="stats-grid">
      <n-gi>
        <div class="stat-card">
          <div class="stat-value">{{ store.reports.length }}</div>
          <div class="stat-label">报表总数</div>
        </div>
      </n-gi>
      <n-gi>
        <div class="stat-card">
          <div class="stat-value">{{ pendingCount }}</div>
          <div class="stat-label">待核对</div>
        </div>
      </n-gi>
      <n-gi>
        <div class="stat-card">
          <div class="stat-value">{{ checkingCount }}</div>
          <div class="stat-label">核对中</div>
        </div>
      </n-gi>
      <n-gi>
        <div class="stat-card">
          <div class="stat-value">{{ publishedCount }}</div>
          <div class="stat-label">已发布</div>
        </div>
      </n-gi>
    </n-grid>

    <n-card title="报表候选清单" class="report-list-card">
      <template #header-extra>
        <n-space>
          <n-select
            v-model:value="filterStatus"
            placeholder="筛选状态"
            :options="statusOptions"
            style="width: 150px"
            clearable
          />
          <n-select
            v-model:value="filterCategory"
            placeholder="筛选类别"
            :options="categoryOptions"
            style="width: 150px"
            clearable
          />
        </n-space>
      </template>
      <n-data-table
        :columns="columns"
        :data="filteredReports"
        :pagination="pagination"
        :bordered="false"
      />
    </n-card>

    <n-card title="发布记录" class="publish-records-card" style="margin-top: 20px;">
      <n-data-table
        :columns="publishColumns"
        :data="store.publishRecords"
        :pagination="pagination"
        :bordered="false"
      />
    </n-card>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, h } from 'vue';
import { useRouter } from 'vue-router';
import { NButton, NSpace, NSelect, NDataTable, NCard, NGrid, NGi, useMessage } from 'naive-ui';
import { useReportStore } from '@/stores/reportStore';
import StatusTag from '@/components/StatusTag.vue';
import type { Report, ReportStatus, ReportCategory } from '@/types';

const router = useRouter();
const store = useReportStore();
const message = useMessage();

const filterStatus = ref<ReportStatus | null>(null);
const filterCategory = ref<ReportCategory | null>(null);

const statusOptions = [
  { label: '草稿', value: '草稿' },
  { label: '待核对', value: '待核对' },
  { label: '核对中', value: '核对中' },
  { label: '已发布', value: '已发布' },
  { label: '已下线', value: '已下线' }
];

const categoryOptions = [
  { label: '运营分析', value: '运营分析' },
  { label: '财务分析', value: '财务分析' },
  { label: '销售分析', value: '销售分析' },
  { label: '用户分析', value: '用户分析' },
  { label: '供应链', value: '供应链' },
  { label: '人力资源', value: '人力资源' },
  { label: '其他', value: '其他' }
];

const pendingCount = computed(() => store.reports.filter(r => r.status === '待核对').length);
const checkingCount = computed(() => store.reports.filter(r => r.status === '核对中').length);
const publishedCount = computed(() => store.reports.filter(r => r.status === '已发布').length);

const filteredReports = computed(() => {
  let result = store.reports;
  if (filterStatus.value) {
    result = result.filter(r => r.status === filterStatus.value);
  }
  if (filterCategory.value) {
    result = result.filter(r => r.category === filterCategory.value);
  }
  return result;
});

const pagination = { pageSize: 10 };

const columns = [
  {
    title: '报表名称',
    key: 'name',
    render: (row: Report) => h(NButton, { text: true, type: 'primary', onClick: () => router.push(`/report/${row.id}`) }, () => row.name)
  },
  { title: '报表编码', key: 'code' },
  { title: '类别', key: 'category' },
  { title: '负责人', key: 'owner' },
  { title: '版本', key: 'version' },
  {
    title: '状态',
    key: 'status',
    render: (row: Report) => h(StatusTag, { status: row.status })
  },
  { title: '更新时间', key: 'updateTime' }
];

const publishColumns = [
  { title: '报表名称', key: 'reportName' },
  { title: '版本', key: 'version' },
  { title: '发布时间', key: 'publishTime' },
  { title: '发布人', key: 'publisher' },
  { title: '发布类型', key: 'publishType' },
  { title: '准备度评分', key: 'readinessScore' },
  {
    title: '状态',
    key: 'readinessStatus',
    render: (row: any) => h(StatusTag, { status: row.readinessStatus })
  }
];

function handleReset() {
  store.resetData();
  message.success('数据已重置');
}
</script>

<style scoped>
.dashboard {
  padding: 24px;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.page-title {
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.stats-grid {
  margin-bottom: 24px;
}

.stat-card {
  background: #fff;
  border-radius: 8px;
  padding: 24px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.stat-value {
  font-size: 36px;
  font-weight: 700;
  color: #409EFF;
  margin-bottom: 8px;
}

.stat-label {
  font-size: 14px;
  color: #666;
}

.report-list-card,
.publish-records-card {
  background: #fff;
  border-radius: 8px;
}
</style>

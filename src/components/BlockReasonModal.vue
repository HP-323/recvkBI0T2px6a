<template>
  <n-modal v-model:show="showModal" preset="card" :title="title" style="width: 600px; max-width: 90vw;">
    <n-form ref="formRef" :model="formData" :rules="rules" label-placement="left" label-width="100px">
      <n-form-item label="类型" path="type">
        <n-select v-model:value="formData.type" :options="typeOptions" />
      </n-form-item>
      <n-form-item label="标题" path="title">
        <n-input v-model:value="formData.title" placeholder="请输入标题" />
      </n-form-item>
      <n-form-item label="描述" path="description">
        <n-input v-model:value="formData.description" type="textarea" placeholder="请输入描述" :rows="3" />
      </n-form-item>
      <n-form-item label="严重程度" path="severity">
        <n-select v-model:value="formData.severity" :options="severityOptions" />
      </n-form-item>
      <n-form-item label="状态" path="status">
        <n-select v-model:value="formData.status" :options="statusOptions" />
      </n-form-item>
      <n-form-item v-if="formData.status === '已解决'" label="解决方案" path="resolution">
        <n-input v-model:value="formData.resolution" type="textarea" placeholder="请输入解决方案" :rows="2" />
      </n-form-item>
    </n-form>
    <template #footer>
      <div style="display: flex; justify-content: flex-end; gap: 12px;">
        <n-button @click="handleCancel">取消</n-button>
        <n-button type="primary" @click="handleSubmit">确定</n-button>
      </div>
    </template>
  </n-modal>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { NModal, NForm, NFormItem, NInput, NSelect, NButton, type FormInst } from 'naive-ui';
import type { BlockReason, BlockType, BlockSeverity, BlockStatus } from '@/types';

interface Props {
  show: boolean;
  title?: string;
  initialData?: Partial<BlockReason>;
}

interface Emits {
  (e: 'update:show', value: boolean): void;
  (e: 'submit', data: Partial<BlockReason>): void;
}

const props = withDefaults(defineProps<Props>(), {
  title: '编辑阻断原因',
  initialData: () => ({})
});

const emit = defineEmits<Emits>();

const showModal = ref(props.show);
const formRef = ref<FormInst | null>(null);

const formData = ref({
  type: '核对未完成' as BlockType,
  title: '',
  description: '',
  severity: '阻断' as BlockSeverity,
  status: '待处理' as BlockStatus,
  resolution: ''
});

const typeOptions = [
  { label: '核对未完成', value: '核对未完成' },
  { label: '确认缺失', value: '确认缺失' },
  { label: '数据异常', value: '数据异常' },
  { label: '权限问题', value: '权限问题' },
  { label: '口径争议', value: '口径争议' },
  { label: '其他', value: '其他' }
];

const severityOptions = [
  { label: '阻断', value: '阻断' },
  { label: '严重', value: '严重' },
  { label: '一般', value: '一般' },
  { label: '提示', value: '提示' }
];

const statusOptions = [
  { label: '待处理', value: '待处理' },
  { label: '处理中', value: '处理中' },
  { label: '已解决', value: '已解决' },
  { label: '已忽略', value: '已忽略' }
];

const rules = {
  title: { required: true, message: '请输入标题', trigger: 'blur' },
  description: { required: true, message: '请输入描述', trigger: 'blur' }
};

watch(() => props.show, (val) => {
  showModal.value = val;
  if (val && props.initialData) {
    formData.value = {
      type: props.initialData.type || '核对未完成',
      title: props.initialData.title || '',
      description: props.initialData.description || '',
      severity: props.initialData.severity || '阻断',
      status: props.initialData.status || '待处理',
      resolution: props.initialData.resolution || ''
    };
  }
});

watch(showModal, (val) => {
  emit('update:show', val);
});

function handleCancel() {
  showModal.value = false;
}

function handleSubmit() {
  formRef.value?.validate(() => {
    emit('submit', { ...formData.value });
    showModal.value = false;
  });
}
</script>

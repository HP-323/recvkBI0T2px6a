<template>
  <n-modal v-model:show="showModal" preset="card" title="编辑核对项" style="width: 600px; max-width: 90vw;">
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
      <n-form-item label="是否核心" path="isCore">
        <n-switch v-model:value="formData.isCore" />
      </n-form-item>
      <n-form-item label="核对人" path="checkedBy">
        <n-input v-model:value="formData.checkedBy" placeholder="请输入核对人" />
      </n-form-item>
      <n-form-item label="状态" path="status">
        <n-select v-model:value="formData.status" :options="statusOptions" />
      </n-form-item>
      <n-form-item label="备注" path="remark">
        <n-input v-model:value="formData.remark" type="textarea" placeholder="请输入备注" :rows="2" />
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
import { NModal, NForm, NFormItem, NInput, NSelect, NButton, NSwitch, type FormInst } from 'naive-ui';
import type { CheckItem, CheckItemType, CheckItemStatus } from '@/types';

interface Props {
  show: boolean;
  initialData?: Partial<CheckItem>;
}

interface Emits {
  (e: 'update:show', value: boolean): void;
  (e: 'submit', data: Partial<CheckItem>): void;
}

const props = withDefaults(defineProps<Props>(), {
  initialData: () => ({})
});

const emit = defineEmits<Emits>();

const showModal = ref(props.show);
const formRef = ref<FormInst | null>(null);

const formData = ref({
  type: '口径定义' as CheckItemType,
  title: '',
  description: '',
  isCore: false,
  checkedBy: '',
  status: '未开始' as CheckItemStatus,
  remark: ''
});

const typeOptions = [
  { label: '口径定义', value: '口径定义' },
  { label: '数据来源', value: '数据来源' },
  { label: '计算逻辑', value: '计算逻辑' },
  { label: '阈值设置', value: '阈值设置' },
  { label: '权限配置', value: '权限配置' },
  { label: '时间范围', value: '时间范围' },
  { label: '过滤条件', value: '过滤条件' },
  { label: '其他', value: '其他' }
];

const statusOptions = [
  { label: '未开始', value: '未开始' },
  { label: '待确认', value: '待确认' },
  { label: '已通过', value: '已通过' },
  { label: '有问题', value: '有问题' }
];

const rules = {
  title: { required: true, message: '请输入标题', trigger: 'blur' },
  description: { required: true, message: '请输入描述', trigger: 'blur' }
};

watch(() => props.show, (val) => {
  showModal.value = val;
  if (val && props.initialData) {
    formData.value = {
      type: props.initialData.type || '口径定义',
      title: props.initialData.title || '',
      description: props.initialData.description || '',
      isCore: props.initialData.isCore || false,
      checkedBy: props.initialData.checkedBy || '',
      status: props.initialData.status || '未开始',
      remark: props.initialData.remark || ''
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

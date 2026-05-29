<template>
  <n-config-provider :theme-overrides="themeOverrides">
    <n-message-provider>
      <n-layout class="app-layout">
        <n-layout-header class="app-header" bordered>
          <div class="header-content">
            <div class="logo">
              <span class="logo-icon">📋</span>
              <span class="logo-text">报表发布口径核对清单</span>
            </div>
            <n-menu
              mode="horizontal"
              :options="menuOptions"
              :value="currentMenu"
              @update:value="handleMenuClick"
            />
          </div>
        </n-layout-header>
        <n-layout-content class="app-content">
          <router-view />
        </n-layout-content>
      </n-layout>
    </n-message-provider>
  </n-config-provider>
</template>

<script setup lang="ts">
import { computed, h } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { NConfigProvider, NLayout, NLayoutHeader, NLayoutContent, NMenu, NMessageProvider, type MenuOption } from 'naive-ui';

const router = useRouter();
const route = useRoute();

const themeOverrides = {
  common: {
    primaryColor: '#409EFF',
    primaryColorHover: '#66b1ff',
    primaryColorPressed: '#3a8ee6'
  }
};

const menuOptions: MenuOption[] = [
  {
    label: '首页',
    key: 'dashboard'
  }
];

const currentMenu = computed(() => {
  if (route.path === '/') return 'dashboard';
  return 'dashboard';
});

function handleMenuClick(key: string) {
  if (key === 'dashboard') {
    router.push('/');
  }
}
</script>

<style scoped>
.app-layout {
  min-height: 100vh;
}

.app-header {
  height: 60px;
  display: flex;
  align-items: center;
}

.header-content {
  width: 100%;
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 24px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
}

.logo-icon {
  font-size: 24px;
}

.logo-text {
  font-size: 18px;
  font-weight: 600;
  color: #333;
}

.app-content {
  background: #f5f7fa;
}
</style>

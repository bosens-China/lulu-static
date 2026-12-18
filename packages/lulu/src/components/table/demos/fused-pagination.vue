<script setup lang="ts">
import LuTable from 'lulu-for-vuestatic/LuTable.vue'
import type { LuTableColumn } from 'lulu-for-vuestatic/utils/table'

const columns: readonly LuTableColumn[] = [
  { key: 'name', label: '组件名', mono: true },
  { key: 'title', label: '中文名' },
  { key: 'category', label: '分类' },
  { key: 'runtime', label: '客户端 JS', align: 'right', mono: true },
]

const rows: readonly Record<string, string | number>[] = [
  { name: 'LuButton', title: '按钮', category: '基础', runtime: '0 B' },
  { name: 'LuIcon', title: '图标', category: '基础', runtime: '0 B' },
  { name: 'LuKbd', title: '快捷键徽标', category: '基础', runtime: '0 B' },
  { name: 'LuBreadcrumb', title: '面包屑导航', category: '布局', runtime: '0 B' },
  { name: 'LuEmpty', title: '空状态', category: '反馈', runtime: '0 B' },
  { name: 'LuForm', title: '表单验证', category: '表单', runtime: '细粒度 JS' },
  { name: 'LuDrawer', title: '抽屉', category: '交互', runtime: '细粒度 JS' },
  { name: 'LuCommand', title: '命令搜索面板', category: '交互', runtime: '细粒度 JS' },
  { name: 'LuCodeBlock', title: '高亮代码块', category: '数据', runtime: '细粒度 JS' },
  { name: 'LuTable', title: '数据表格', category: '数据', runtime: '细粒度 JS' },
]
</script>

<template>
  <LuTable :columns="columns" :rows="rows" :pagination="true" :page-size="4" :striped="true" />
</template>

import type { Meta, StoryObj } from '@storybook/vue3-vite'
import LuTable from './LuTable.vue'
import type { LuTableColumn } from '../../utils/table'

const columns: LuTableColumn[] = [
  { key: 'name', label: '组件名', mono: true },
  { key: 'category', label: '分类' },
  { key: 'tier', label: '交互层级' },
  { key: 'js', label: 'JS 体积', align: 'right', mono: true },
]

const rows = [
  { name: 'LuButton', category: '基础', tier: '纯静态', js: '0 B' },
  { name: 'LuIcon', category: '基础', tier: '纯静态', js: '0 B' },
  { name: 'LuTag', category: '基础', tier: '纯静态', js: '0 B' },
  { name: 'LuCard', category: '布局', tier: '纯静态', js: '0 B' },
  { name: 'LuCollapse', category: '布局', tier: '纯静态', js: '0 B' },
  { name: 'LuDrawer', category: '交互', tier: '细粒度 JS', js: '1.3 KB' },
  { name: 'LuTable', category: '数据', tier: '细粒度 JS', js: '2.4 KB' },
  { name: 'LuForm', category: '表单', tier: '细粒度 JS', js: '3.6 KB' },
]

const meta: Meta<typeof LuTable> = {
  title: '数据/LuTable',
  component: LuTable,
  tags: ['autodocs'],
  argTypes: {
    striped: { control: 'boolean' },
    compact: { control: 'boolean' },
    loading: { control: 'boolean' },
    pagination: { control: 'boolean' },
    pageSize: { control: { type: 'number', min: 2, max: 10, step: 1 } },
  },
  args: {
    columns,
    rows,
    striped: true,
    compact: false,
    loading: false,
    pagination: true,
    pageSize: 4,
    caption: '融合内置分页与加载态的 LuTable 示例',
  },
}

export default meta
type Story = StoryObj<typeof LuTable>

export const Paginated: Story = {}

export const LoadingState: Story = {
  args: {
    loading: true,
    loadingText: '正在刷新表格数据…',
    pagination: false,
  },
}

export const EmptyState: Story = {
  args: {
    rows: [],
    emptyText: '暂无符合条件的组件记录',
    pagination: false,
  },
}

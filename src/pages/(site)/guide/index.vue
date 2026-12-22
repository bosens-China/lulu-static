<script setup lang="ts">
import { definePageMeta, href } from 'vite-plugin-vue-static'
import GuideArticle from '@/components/GuideArticle.vue'
import { GETTING_STARTED_DOC, GUIDES_CATALOG } from '@/data/guide-catalog'

definePageMeta({
  title: '快速上手 — LuLu Static 使用指南',
  description: '了解 LuLu Static（@vue-static-template/lulu）作为 vite-plugin-vue-static 官方组件库的定位，5 分钟搭建零 VDOM 的 Vue 静态应用。',
  lang: 'zh-CN',
})

const nextGuide = GUIDES_CATALOG[1]
</script>

<template>
  <GuideArticle
    :doc="GETTING_STARTED_DOC.meta"
    :html="GETTING_STARTED_DOC.html"
    :toc="GETTING_STARTED_DOC.toc"
    :next-href="nextGuide ? href('/guide/[slug]', { slug: nextGuide.slug }) : ''"
    :next-title="nextGuide ? nextGuide.title : ''"
  />
</template>

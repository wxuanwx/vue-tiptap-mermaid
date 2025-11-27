<template>
  <div class="container">
    <EditorContent :editor="md" />
  </div>
</template>

<script setup lang="ts">
import { Editor, EditorContent } from '@tiptap/vue-3'
import StarterKit from '@tiptap/starter-kit'
import { Markdown } from 'tiptap-markdown'
import MarkdownMermaid from '../package/Mermaid/index'
const content =
    '在当前经济面临消费需求不足与通缩压力的背景下，政策层面正通过财政、税收、补贴等工具系统性推动消费品以旧换新，成为撬动内需的重要支点。\n\n```mermaid\nflowchart TD\n    A["政策红利驱动消费升级"] --> B{"财政与补贴工具应用"}\n    B --> C["汽车以旧换新中央财政预拨资金[1]"]\n    B --> D["家电补贴达售价15%-20%[2]"]\n    A --> E{"技术标准引导升级"}\n    E --> F["提升能耗与排放标准[3]"]\n    E --> G["推动绿色低碳产品渗透"]\n    A --> H{"循环体系与产业转型"}\n    H --> I["建设回收站点与绿色分拣中心[3]"]\n    H --> J["‘1+N’政策体系央地联动[3]"]\n    H --> K["广东‘1+3+8’地方实践[4]"]\n    A --> L{"综合效应"}\n    L --> M["降低消费成本"]\n    L --> N["优化供给结构"]\n    L --> O["释放内需潜力"]\n```\n### 参考文献'
const md = new Editor({
  extensions: [
    StarterKit,
    Markdown.configure({
      html: true,
      tightLists: true,
      tightListClass: 'tight',
      bulletListMarker: '-',
      linkify: false,
      breaks: false,
      transformPastedText: true,
      transformCopiedText: true
    }),
    MarkdownMermaid
  ],
  editable: false,
  content
})
</script>

<style  lang="scss">
.container {
  width: 500px;
}

</style>

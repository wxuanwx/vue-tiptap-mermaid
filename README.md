# vue-tiptap-mermaid

vue3移动端富文本编辑器

[English](https://github.com/wxuanwx/vue-tiptap-mermaid/blob/master/README_en.md)

## 安装

    npm i vue-tiptap-mermaid
    pnpm i vue-tiptap-mermaid
    yarn add vue-tiptap-mermaid

## 使用

```
// index.vue
<script setup lang="ts">
  import { Editor, EditorContent } from '@tiptap/vue-3'
  import MarkdownMermaid from 'vue-tiptap-mermaid'
  new Editor({
    extensions: [
      ...
      MarkdownMermaid
    ]
  })
</script>
```

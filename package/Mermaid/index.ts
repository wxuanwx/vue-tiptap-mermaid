import { mergeAttributes, Node } from '@tiptap/vue-3'
import { Plugin, PluginKey } from '@tiptap/pm/state'
import { nextTick } from 'vue'
import drawMermaidData, { errorSvg } from './draw-mermaid'
import svg64 from './svg'
import './index.scss'

// 工具方法：将Mermaid代码渲染为SVG
export async function renderMermaidToSvg(id: string, code: string) {
  try {
    const data = await drawMermaidData.drawMermaid(code, id)
    if (!data) {
      return
    }
    const imgDom = document.getElementById(id) as HTMLImageElement
    if (!imgDom) {
      return
    }
    imgDom?.parentElement?.classList.remove('mermaid-image-loading')
    imgDom.src = data.src
    imgDom.width = data.width
    imgDom.height = data.height
  } catch (error) {
    const imgDom = document.getElementById(id) as HTMLImageElement
    if (imgDom) {
      imgDom.parentElement?.classList.remove('mermaid-image-loading')
      imgDom.parentElement?.classList.add('mermaid-image-error')
      imgDom.src = errorSvg
    }
    console.error('Mermaid渲染错误:', '\n\n', code, '\n\n', error)
  }
}
export interface MermaidOptions {
  theme?: 'default' | 'dark' | 'forest' | 'neutral'
  defaultWidth?: string
  defaultHeight?: string
  liveUpdate?: boolean
  initialContent?: string
  code: {
    default: string
  }
  isMermaid: boolean
}
function extractMermaidCode(html: string) {
  const regex = /<div class="mermaid-image-container">\s*<img[^>]*data-mermaid="true"[^>]*data-mermaid-code="([^"]+)"[^>]*>\s*<\/div>/g
  return html.replace(regex, (match, code) => {
    const decodedCode = code
      .replace(/&quot;/g, '"')
      .replace(/&amp;/g, '&')
      .replace(/&lt;/g, '<')
      .replace(/&gt;/g, '>')
    return '```mermaid\n\t' + decodedCode + '\n```'
  })
}
 const MarkdownMermaid = Node.create<MermaidOptions>({
  name: 'mermaid',
  priority: 120,
  group: 'block',
  content: 'block+',
  marks: '',
  atom: true,
  addOptions() {
    return {
      code: {
        default: '' // 默认值为空字符串
      },
      isMermaid: true,
      theme: 'default',
      defaultWidth: '100%',
      defaultHeight: 'auto',
      liveUpdate: true,
      HTMLAttributes: {
        contenteditable: false
      }
    }
  },
  // 解析HTML：同时支持Markdown生成的结构和直接HTML结构
  parseHTML() {
    return [
      {
        // 匹配Markdown解析后的结构：pre元素
        tag: 'pre',
        getAttrs: (element) => {
          const preEl = element as HTMLPreElement
          const codeEl = preEl.querySelector('code')
          if (!codeEl) return false
          const codeClass = codeEl.className
          // 匹配language-mermaid
          const isMermaid = codeClass.includes('language-mermaid')
          if (!isMermaid) return false
          this.options.code.default = codeEl.textContent || ''
          return {
            code: codeEl.textContent || ''
          }
        }
      }
    ]
  },

  // 渲染为img标签
  renderHTML({ node, HTMLAttributes }) {
    const code = this.options.code.default || node.textContent.replace(/(  +)/g, '\n$1') || ''
    if (!code) return ['div']
    const id = 'mermaid-image-id' + Date.now().toString()
    // 默认svg图
    const svg = `<svg t="1754458241553" class="icon" viewBox="0 0 1024 1024" version="1.1" xmlns="http://www.w3.org/2000/svg" p-id="4534" width="200" height="200"><path d="M896 896H96a32 32 0 0 1-32-32V224a32 32 0 0 1 64 0v608h768a32 32 0 1 1 0 64z" p-id="4535" fill="#bfbfbf"></path><path d="M247.008 640a32 32 0 0 1-20.992-56.192l200.992-174.24a32 32 0 0 1 42.272 0.288l172.128 153.44 229.088-246.304a32 32 0 0 1 46.88 43.616l-250.432 269.216a31.936 31.936 0 0 1-44.704 2.08l-174.56-155.52-179.744 155.84a31.872 31.872 0 0 1-20.928 7.776z" p-id="4536" fill="#bfbfbf"></path></svg>`
    // 生成真实的svg图并替换
    // code被Markdown插件处理，去掉了换行，先使用code保存的，以后再去尝试写一个拓展Markdown的插件，处理一下code失去换行的问题
    const mermaidCode = code.trim()
    // debouncedRender(id, mermaidCode)
    nextTick(() => renderMermaidToSvg(id, mermaidCode))
    return [
      'div',
      mergeAttributes(HTMLAttributes, { class: 'mermaid-image-container mermaid-image-loading' }),
      [
        'img',
        {
          id,
          src: svg64(svg),
          width: '20',
          height: '20',
          draggable: false,
          'data-mermaid': 'true',
          'data-mermaid-code': mermaidCode
        }
      ]
    ]
  },
  addStorage() {
    return {
      parse: (text: string) => {
        return extractMermaidCode(text)
      }
    }
  },
  addProseMirrorPlugins() {
    return [
      new Plugin({
        key: new PluginKey('mermaid'),
        props: {
          // 监听键盘输入
          // handleDOMEvents: {
          //   input: (view) => {
          //     console.log('handleDOMEvents view', view)
          //     if (this.options.liveUpdate) {
          //       const { state } = view
          //       const { selection } = state
          //       const node = state.doc.nodeAt(selection.from)
          //       if (node && node.type.name === this.name) {
          //         view.dispatch(state.tr.setNodeMarkup(selection.from))
          //       }
          //     }
          //     return false
          //   }
          // },
          // handleTextInput(view, from: number, to: number, text: string) {
          //   console.log('handleTextInput view', view, text)
          // }
        }
      })
    ]
  }
})

export default MarkdownMermaid
import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Rain Docs",
  description: "听雨滴落的声音，欢迎来到 Rain Docs。",
  base: "/vp/",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: '主页', link: '/' },
      { text: '小说：时光旅人', link: '/theTime/overview' }
    ],

    sidebar: [
      {
        text: '时光旅人 The Time',
        items: [
          { text: 'Play O 回到过去', link: '/theTime/j0c0' },
          { text: 'Play I 智识游戏', link: '/theTime/j0c1' },
          { text: '第1章 峡谷里面称王', link: '/theTime/j1c1' },
          { text: '第2章 干什么？', link: '/theTime/j1c2' },
          { text: '第3章 你是那个“我”', link: '/theTime/j1c3' },
          { text: '第4章 你像天外来物一样', link: '/theTime/j1c4' },
          { text: '第5章 我是财经大亨哒！', link: '/theTime/j1c5' },
          { text: '第6章 魔术，很神奇吧？', link: '/theTime/j1c6' },
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/linxianlww/' }
    ]
  }
})

import type { SiteConfig } from '@/types/site'

export const siteConfig: SiteConfig = {
  basic: {
    title: '科研工具库',  // 修改为你的网站标题
    description: '汇集科研工作中常用的工具、平台和资源',  // 修改为你的网站描述
    keywords: '科研, 工具, 论文, 数据分析, 学术'  // 修改为你的关键词
  },
  appearance: {
    logo: '/logo.png',  // 修改为你的logo路径（放在 public/logo.png）
    favicon: '/favicon.ico',  // 修改为你的favicon路径
    theme: 'system'  // 支持: 'light' | 'dark' | 'system'
  },
  navigation: {
    linkTarget: '_blank'  // '_blank' 新标签页打开 | '_self' 当前页打开
  }
}

export function getSiteConfig(): SiteConfig {
  return siteConfig
}

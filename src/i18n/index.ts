export const locales = ['zh', 'en'] as const
export type Locale = (typeof locales)[number]
export const defaultLocale: Locale = 'zh'

export function isLocale(value: string | undefined): value is Locale {
  return value === 'zh' || value === 'en'
}

export function getLocaleFromUrl(url: URL): Locale {
  const [, firstSegment] = url.pathname.split('/')
  return isLocale(firstSegment) ? firstSegment : defaultLocale
}

export function getOtherLocale(locale: Locale): Locale {
  return locale === 'zh' ? 'en' : 'zh'
}

export function localizePath(path: string, locale: Locale): string {
  const normalized = path.startsWith('/') ? path : `/${path}`
  if (normalized === '/') {
    return `/${locale}`
  }
  const stripped = normalized.replace(/^\/(zh|en)(?=\/|$)/, '')
  return `/${locale}${stripped || ''}`
}

export function getPostLocale(postId: string): Locale {
  const [firstSegment] = postId.split('/')
  return isLocale(firstSegment) ? firstSegment : defaultLocale
}

export function getPostSlug(postId: string): string {
  return postId.replace(/^(zh|en)\//, '')
}

export function formatReadingTime(
  minutes: number | undefined,
  fallbackText: string | undefined,
  locale: Locale,
): string | undefined {
  if (typeof minutes === 'number' && !Number.isNaN(minutes)) {
    const rounded = Math.max(1, Math.ceil(minutes))
    return locale === 'zh' ? `${rounded} 分钟阅读` : `${rounded} min read`
  }
  return fallbackText
}

export const ui = {
  zh: {
    htmlLang: 'zh-CN',
    giscusLang: 'zh-CN',
    nav: {
      home: '首页',
      about: '关于',
      archive: '归档',
    },
    home: {
      series: '系列',
      tags: '标签',
      latestPosts: '最新文章',
      archive: '全部归档',
      viewAll: '全部',
    },
    post: {
      read: '阅读',
      continue: '继续阅读',
      nextPrefix: '下一篇：',
      seriesSuffix: '系列',
      morePosts: '更多文章',
      comments: '评论',
      toc: '目录',
    },
    archive: {
      title: '归档',
      description: '所有中文文章归档',
      pageSuffix: (n: number) => ` - 第 ${n} 页`,
      newerPosts: '较新文章',
      olderPosts: '较早文章',
      pageHeader: '文章归档',
      empty: '暂无文章。',
    },
    tags: {
      titlePrefix: '标签：',
      description: (tag: string) => `所有带有「${tag}」标签的文章`,
      pageHeaderSegment: '标签',
      indexTitle: '全部标签',
      indexDescription: '所有中文文章标签汇总',
      backToAll: '全部标签',
      empty: '暂无标签',
    },
    series: {
      titlePrefix: '系列：',
      description: (series: string) => `「${series}」系列的全部文章`,
      pageHeaderSegment: '系列',
      indexTitle: '全部系列',
      indexDescription: '所有中文文章系列汇总',
      backToAll: '全部系列',
      empty: '暂无系列',
    },
    pagination: {
      previous: '上一页',
      next: '下一页',
    },
    search: {
      openSearch: '打开搜索',
      devNoticeLine1: '站内搜索仅在生产构建后可用。',
      devNoticeLine2: '请运行构建并预览以在本地测试搜索功能。',
    },
    theme: {
      selectTheme: '切换主题',
    },
    calendar: {
      totalCountLastYear: '过去一年共 {{count}} 次提交',
      totalCountYear: '{{year}} 年共 {{count}} 次提交',
      less: '少',
      more: '多',
    },
    langSwitch: {
      buttonText: 'EN',
      ariaLabel: 'Switch to English',
    },
    notFound: {
      backHome: '返回首页',
    },
  },
  en: {
    htmlLang: 'en',
    giscusLang: 'en',
    nav: {
      home: 'Home',
      about: 'About',
      archive: 'Archive',
    },
    home: {
      series: 'Series',
      tags: 'Tags',
      latestPosts: 'Latest Posts',
      archive: 'Archive',
      viewAll: 'View all',
    },
    post: {
      read: 'Read',
      continue: 'Continue',
      nextPrefix: 'Next: ',
      seriesSuffix: 'Series',
      morePosts: 'More Posts',
      comments: 'Comments',
      toc: 'Table of Contents',
    },
    archive: {
      title: 'Archive',
      description: 'All posts in the archive',
      pageSuffix: (n: number) => ` - Page ${n}`,
      newerPosts: 'Newer Posts',
      olderPosts: 'Older Posts',
      pageHeader: 'Archive',
      empty: 'No posts yet.',
    },
    tags: {
      titlePrefix: 'Tag: ',
      description: (tag: string) => `All posts tagged with ${tag}`,
      pageHeaderSegment: 'Tag',
      indexTitle: 'Tags',
      indexDescription: 'Browse all post tags',
      backToAll: 'All Tags',
      empty: 'No tags yet.',
    },
    series: {
      titlePrefix: 'Series: ',
      description: (series: string) => `All posts in the ${series} series`,
      pageHeaderSegment: 'Series',
      indexTitle: 'Series',
      indexDescription: 'Browse all post series',
      backToAll: 'All Series',
      empty: 'No series yet.',
    },
    pagination: {
      previous: 'Previous',
      next: 'Next',
    },
    search: {
      openSearch: 'Open Search',
      devNoticeLine1: 'Search is only available in production builds.',
      devNoticeLine2: 'Try building and previewing the site to test it out locally.',
    },
    theme: {
      selectTheme: 'Select Theme',
    },
    calendar: {
      totalCountLastYear: '{{count}} contributions in the last year',
      totalCountYear: '{{count}} contributions in {{year}}',
      less: 'Less',
      more: 'More',
    },
    langSwitch: {
      buttonText: '中',
      ariaLabel: '切换到中文',
    },
    notFound: {
      backHome: 'Back to Home',
    },
  },
} as const

export function useTranslations(locale: Locale) {
  return ui[locale]
}

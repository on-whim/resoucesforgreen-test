// 数据类型定义
export interface SidebarItem {
  id: string;
  name: string;
  icon: string;
  order: number;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  categoryId: string;
  icon: string;
  url?: string;
  detailedContent: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Tutorial {
  id: string;
  title: string;
  description: string;
  icon: string;
  content: string;
  category: string;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Admin {
  id: string;
  username: string;
  password: string;
}

export interface SiteSettings {
  siteName: string;
  siteDescription: string;
  primaryColor: string;
}

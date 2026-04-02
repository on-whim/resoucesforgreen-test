import { createClient } from '@supabase/supabase-js';

// Supabase 配置
const supabaseUrl = 'https://lldtehdvxmzgmjstcxde.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxsZHRlaGR2eG16Z21qc3RjeGRlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzUwOTMyNTIsImV4cCI6MjA5MDY2OTI1Mn0.msIbXrHIBMBNcUC_SfHu4lUJzP9DqC0onlBqW0F2b6w';
const supabaseServiceKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxsZHRlaGR2eG16Z21qc3RjeGRlIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NTA5MzI1MiwiZXhwIjoyMDkwNjY5MjUyfQ.mtWXnlEofyCXmfN8vMJw-ZwURzaIKYeXqIPevDhbe7E';

// 公开客户端 - 用于读取数据
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// 服务端客户端 - 用于管理员操作（需要后端或安全环境下使用）
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

// 类型定义
export interface Admin {
  id: string;
  username: string;
  password: string;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  item_order: number;
  created_at: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string | null;
  category_id: string | null;
  icon: string;
  url: string | null;
  detailed_content: string | null;
  tags: string[];
  created_at: string;
  updated_at: string;
  category?: Category;
}

export interface Tutorial {
  id: string;
  title: string;
  description: string | null;
  icon: string;
  content: string | null;
  category: string;
  tags: string[];
  created_at: string;
  updated_at: string;
}

export interface SiteSettings {
  id: number;
  site_name: string;
  site_description: string;
  primary_color: string;
}

// 数据库服务类
export class DatabaseService {
  // ==================== 管理员相关 ====================

  // 验证管理员登录
  static async validateAdmin(username: string, password: string): Promise<Admin | null> {
    const { data, error } = await supabase
      .from('admins')
      .select('*')
      .eq('username', username)
      .eq('password', password)
      .single();

    if (error || !data) return null;
    return data;
  }

  // 获取所有管理员
  static async getAdmins(): Promise<Admin[]> {
    const { data, error } = await supabase
      .from('admins')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Error fetching admins:', error);
      return [];
    }
    return data || [];
  }

  // 添加管理员
  static async addAdmin(username: string, password: string): Promise<boolean> {
    const { error } = await supabaseAdmin
      .from('admins')
      .insert([{ username, password }]);

    return !error;
  }

  // 删除管理员
  static async deleteAdmin(id: string): Promise<boolean> {
    const { error } = await supabaseAdmin
      .from('admins')
      .delete()
      .eq('id', id);

    return !error;
  }

  // ==================== 分类相关 ====================

  // 获取所有分类
  static async getCategories(): Promise<Category[]> {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('item_order', { ascending: true });

    if (error) {
      console.error('Error fetching categories:', error);
      return [];
    }
    return data || [];
  }

  // 添加分类
  static async addCategory(name: string, icon: string): Promise<Category | null> {
    // 获取当前最大排序值
    const { data: existingData } = await supabase
      .from('categories')
      .select('item_order')
      .order('item_order', { ascending: false })
      .limit(1);

    const maxOrder = existingData?.[0]?.item_order || 0;

    const { data, error } = await supabaseAdmin
      .from('categories')
      .insert([{ name, icon, item_order: maxOrder + 1 }])
      .select()
      .single();

    if (error) {
      console.error('Error adding category:', error);
      return null;
    }
    return data;
  }

  // 更新分类
  static async updateCategory(id: string, name: string, icon: string): Promise<boolean> {
    const { error } = await supabaseAdmin
      .from('categories')
      .update({ name, icon })
      .eq('id', id);

    return !error;
  }

  // 删除分类
  static async deleteCategory(id: string): Promise<boolean> {
    const { error } = await supabaseAdmin
      .from('categories')
      .delete()
      .eq('id', id);

    return !error;
  }

  // ==================== 资源相关 ====================

  // 获取所有资源
  static async getResources(): Promise<Resource[]> {
    const { data: resources, error } = await supabase
      .from('resources')
      .select('*, category:categories(*)')
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching resources:', error);
      return [];
    }
    return resources || [];
  }

  // 获取单个资源
  static async getResource(id: string): Promise<Resource | null> {
    const { data, error } = await supabase
      .from('resources')
      .select('*, category:categories(*)')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching resource:', error);
      return null;
    }
    return data;
  }

  // 添加资源
  static async addResource(resource: {
    title: string;
    description?: string;
    category_id?: string;
    icon?: string;
    url?: string;
    detailed_content?: string;
    tags?: string[];
  }): Promise<Resource | null> {
    const { data, error } = await supabaseAdmin
      .from('resources')
      .insert([{
        title: resource.title,
        description: resource.description || '',
        category_id: resource.category_id || null,
        icon: resource.icon || 'Bot',
        url: resource.url || null,
        detailed_content: resource.detailed_content || resource.description || '',
        tags: resource.tags || []
      }])
      .select('*, category:categories(*)')
      .single();

    if (error) {
      console.error('Error adding resource:', error);
      return null;
    }
    return data;
  }

  // 更新资源
  static async updateResource(id: string, resource: {
    title?: string;
    description?: string;
    category_id?: string | null;
    icon?: string;
    url?: string | null;
    detailed_content?: string;
    tags?: string[];
  }): Promise<boolean> {
    const updateData: any = { updated_at: new Date().toISOString() };
    if (resource.title !== undefined) updateData.title = resource.title;
    if (resource.description !== undefined) updateData.description = resource.description;
    if (resource.category_id !== undefined) updateData.category_id = resource.category_id;
    if (resource.icon !== undefined) updateData.icon = resource.icon;
    if (resource.url !== undefined) updateData.url = resource.url;
    if (resource.detailed_content !== undefined) updateData.detailed_content = resource.detailed_content;
    if (resource.tags !== undefined) updateData.tags = resource.tags;

    const { error } = await supabaseAdmin
      .from('resources')
      .update(updateData)
      .eq('id', id);

    return !error;
  }

  // 删除资源
  static async deleteResource(id: string): Promise<boolean> {
    const { error } = await supabaseAdmin
      .from('resources')
      .delete()
      .eq('id', id);

    return !error;
  }

  // ==================== 教程相关 ====================

  // 获取所有教程
  static async getTutorials(): Promise<Tutorial[]> {
    const { data, error } = await supabase
      .from('tutorials')
      .select('*')
      .order('updated_at', { ascending: false });

    if (error) {
      console.error('Error fetching tutorials:', error);
      return [];
    }
    return data || [];
  }

  // 获取单个教程
  static async getTutorial(id: string): Promise<Tutorial | null> {
    const { data, error } = await supabase
      .from('tutorials')
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      console.error('Error fetching tutorial:', error);
      return null;
    }
    return data;
  }

  // 添加教程
  static async addTutorial(tutorial: {
    title: string;
    description?: string;
    icon?: string;
    content?: string;
    category?: string;
    tags?: string[];
  }): Promise<Tutorial | null> {
    const { data, error } = await supabaseAdmin
      .from('tutorials')
      .insert([{
        title: tutorial.title,
        description: tutorial.description || '',
        icon: tutorial.icon || 'FileText',
        content: tutorial.content || '',
        category: tutorial.category || '未分类',
        tags: tutorial.tags || []
      }])
      .select()
      .single();

    if (error) {
      console.error('Error adding tutorial:', error);
      return null;
    }
    return data;
  }

  // 更新教程
  static async updateTutorial(id: string, tutorial: {
    title?: string;
    description?: string;
    icon?: string;
    content?: string;
    category?: string;
    tags?: string[];
  }): Promise<boolean> {
    const updateData: any = { updated_at: new Date().toISOString() };
    if (tutorial.title !== undefined) updateData.title = tutorial.title;
    if (tutorial.description !== undefined) updateData.description = tutorial.description;
    if (tutorial.icon !== undefined) updateData.icon = tutorial.icon;
    if (tutorial.content !== undefined) updateData.content = tutorial.content;
    if (tutorial.category !== undefined) updateData.category = tutorial.category;
    if (tutorial.tags !== undefined) updateData.tags = tutorial.tags;

    const { error } = await supabaseAdmin
      .from('tutorials')
      .update(updateData)
      .eq('id', id);

    return !error;
  }

  // 删除教程
  static async deleteTutorial(id: string): Promise<boolean> {
    const { error } = await supabaseAdmin
      .from('tutorials')
      .delete()
      .eq('id', id);

    return !error;
  }

  // ==================== 网站设置相关 ====================

  // 获取网站设置
  static async getSiteSettings(): Promise<SiteSettings | null> {
    const { data, error } = await supabase
      .from('site_settings')
      .select('*')
      .eq('id', 1)
      .single();

    if (error) {
      console.error('Error fetching site settings:', error);
      return null;
    }
    return data;
  }

  // 更新网站设置
  static async updateSiteSettings(settings: {
    site_name?: string;
    site_description?: string;
    primary_color?: string;
  }): Promise<boolean> {
    const { error } = await supabaseAdmin
      .from('site_settings')
      .update(settings)
      .eq('id', 1);

    return !error;
  }
}

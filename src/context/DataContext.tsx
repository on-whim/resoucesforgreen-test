import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { DatabaseService, Category, Resource, Tutorial, SiteSettings } from '../lib/supabase';

interface DataContextType {
  // 数据
  sidebarItems: Category[];
  resources: Resource[];
  tutorials: Tutorial[];
  settings: SiteSettings | null;
  isAdmin: boolean;
  isLoading: boolean;
  error: string | null;

  // 管理员操作
  login: (username: string, password: string) => Promise<boolean>;
  logout: () => void;

  // 侧边栏操作
  addSidebarItem: (name: string, icon: string) => Promise<boolean>;
  updateSidebarItem: (id: string, name: string, icon: string) => Promise<boolean>;
  removeSidebarItem: (id: string) => Promise<boolean>;

  // 资源操作
  addResource: (resource: {
    title: string;
    description?: string;
    category_id?: string;
    icon?: string;
    url?: string;
    detailed_content?: string;
    tags?: string[];
  }) => Promise<boolean>;
  updateResource: (id: string, resource: {
    title?: string;
    description?: string;
    category_id?: string | null;
    icon?: string;
    url?: string | null;
    detailed_content?: string;
    tags?: string[];
  }) => Promise<boolean>;
  removeResource: (id: string) => Promise<boolean>;

  // 教程操作
  addTutorial: (tutorial: {
    title: string;
    description?: string;
    icon?: string;
    content?: string;
    category?: string;
    tags?: string[];
  }) => Promise<boolean>;
  updateTutorial: (id: string, tutorial: {
    title?: string;
    description?: string;
    icon?: string;
    content?: string;
    category?: string;
    tags?: string[];
  }) => Promise<boolean>;
  removeTutorial: (id: string) => Promise<boolean>;

  // 管理员管理
  addAdmin: (username: string, password: string) => Promise<boolean>;
  removeAdmin: (id: string) => Promise<boolean>;
  getAdmins: () => Promise<{ id: string; username: string; created_at: string }[]>;

  // 设置操作
  updateSettings: (settings: {
    site_name?: string;
    site_description?: string;
    primary_color?: string;
  }) => Promise<boolean>;

  // 刷新数据
  refreshData: () => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [sidebarItems, setSidebarItems] = useState<Category[]>([]);
  const [resources, setResources] = useState<Resource[]>([]);
  const [tutorials, setTutorials] = useState<Tutorial[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // 加载所有数据
  const loadData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const [categories, resourcesData, tutorialsData, settingsData] = await Promise.all([
        DatabaseService.getCategories(),
        DatabaseService.getResources(),
        DatabaseService.getTutorials(),
        DatabaseService.getSiteSettings()
      ]);

      setSidebarItems(categories);
      setResources(resourcesData);
      setTutorials(tutorialsData);
      setSettings(settingsData);
    } catch (err) {
      console.error('Error loading data:', err);
      setError('加载数据失败，请检查网络连接');
    } finally {
      setIsLoading(false);
    }
  }, []);

  // 初始化加载
  useEffect(() => {
    loadData();

    // 检查本地存储的管理员状态
    const adminStatus = localStorage.getItem('isAdmin');
    if (adminStatus === 'true') {
      setIsAdmin(true);
    }
  }, [loadData]);

  // 登录
  const login = async (username: string, password: string): Promise<boolean> => {
    try {
      const admin = await DatabaseService.validateAdmin(username, password);
      if (admin) {
        setIsAdmin(true);
        localStorage.setItem('isAdmin', 'true');
        localStorage.setItem('adminUsername', username);
        return true;
      }
      return false;
    } catch (err) {
      console.error('Login error:', err);
      return false;
    }
  };

  // 登出
  const logout = () => {
    setIsAdmin(false);
    localStorage.removeItem('isAdmin');
    localStorage.removeItem('adminUsername');
  };

  // 侧边栏操作
  const addSidebarItem = async (name: string, icon: string): Promise<boolean> => {
    const result = await DatabaseService.addCategory(name, icon);
    if (result) {
      await loadData();
      return true;
    }
    return false;
  };

  const updateSidebarItem = async (id: string, name: string, icon: string): Promise<boolean> => {
    const result = await DatabaseService.updateCategory(id, name, icon);
    if (result) {
      await loadData();
      return true;
    }
    return false;
  };

  const removeSidebarItem = async (id: string): Promise<boolean> => {
    const result = await DatabaseService.deleteCategory(id);
    if (result) {
      await loadData();
      return true;
    }
    return false;
  };

  // 资源操作
  const addResource = async (resource: {
    title: string;
    description?: string;
    category_id?: string;
    icon?: string;
    url?: string;
    detailed_content?: string;
    tags?: string[];
  }): Promise<boolean> => {
    const result = await DatabaseService.addResource(resource);
    if (result) {
      await loadData();
      return true;
    }
    return false;
  };

  const updateResource = async (id: string, resource: {
    title?: string;
    description?: string;
    category_id?: string | null;
    icon?: string;
    url?: string | null;
    detailed_content?: string;
    tags?: string[];
  }): Promise<boolean> => {
    const result = await DatabaseService.updateResource(id, resource);
    if (result) {
      await loadData();
      return true;
    }
    return false;
  };

  const removeResource = async (id: string): Promise<boolean> => {
    const result = await DatabaseService.deleteResource(id);
    if (result) {
      await loadData();
      return true;
    }
    return false;
  };

  // 教程操作
  const addTutorial = async (tutorial: {
    title: string;
    description?: string;
    icon?: string;
    content?: string;
    category?: string;
    tags?: string[];
  }): Promise<boolean> => {
    const result = await DatabaseService.addTutorial(tutorial);
    if (result) {
      await loadData();
      return true;
    }
    return false;
  };

  const updateTutorial = async (id: string, tutorial: {
    title?: string;
    description?: string;
    icon?: string;
    content?: string;
    category?: string;
    tags?: string[];
  }): Promise<boolean> => {
    const result = await DatabaseService.updateTutorial(id, tutorial);
    if (result) {
      await loadData();
      return true;
    }
    return false;
  };

  const removeTutorial = async (id: string): Promise<boolean> => {
    const result = await DatabaseService.deleteTutorial(id);
    if (result) {
      await loadData();
      return true;
    }
    return false;
  };

  // 管理员管理
  const addAdmin = async (username: string, password: string): Promise<boolean> => {
    return await DatabaseService.addAdmin(username, password);
  };

  const removeAdmin = async (id: string): Promise<boolean> => {
    return await DatabaseService.deleteAdmin(id);
  };

  const getAdmins = async (): Promise<{ id: string; username: string; created_at: string }[]> => {
    const admins = await DatabaseService.getAdmins();
    return admins.map(a => ({ id: a.id, username: a.username, created_at: a.created_at }));
  };

  // 设置操作
  const updateSettings = async (newSettings: {
    site_name?: string;
    site_description?: string;
    primary_color?: string;
  }): Promise<boolean> => {
    const result = await DatabaseService.updateSiteSettings(newSettings);
    if (result) {
      await loadData();
      return true;
    }
    return false;
  };

  return (
    <DataContext.Provider value={{
      sidebarItems,
      resources,
      tutorials,
      settings,
      isAdmin,
      isLoading,
      error,
      login,
      logout,
      addSidebarItem,
      updateSidebarItem,
      removeSidebarItem,
      addResource,
      updateResource,
      removeResource,
      addTutorial,
      updateTutorial,
      removeTutorial,
      addAdmin,
      removeAdmin,
      getAdmins,
      updateSettings,
      refreshData: loadData
    }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
};

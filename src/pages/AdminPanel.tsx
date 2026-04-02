import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import {
  Settings, Users, FolderOpen, FileText, Palette, LogOut,
  Plus, Edit2, Trash2, Save, X, ChevronRight, Shield, Database
} from 'lucide-react';
import { getIconByName } from '../utils/iconUtils';

type TabType = 'resources' | 'tutorials' | 'categories' | 'admins' | 'settings';

export const AdminPanel: React.FC = () => {
  const navigate = useNavigate();
  const { isAdmin, logout, resources, tutorials } = useData();
  const [activeTab, setActiveTab] = useState<TabType>('resources');

  if (!isAdmin) {
    return (
      <div className="text-center py-16">
        <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Shield className="w-10 h-10 text-red-500" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">权限不足</h2>
        <p className="text-gray-500 mb-6">您需要管理员权限才能访问此页面</p>
        <button
          onClick={() => navigate('/')}
          className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
        >
          返回首页
        </button>
      </div>
    );
  }

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const tabs = [
    { id: 'resources' as TabType, label: '资源管理', icon: Database, count: resources.length },
    { id: 'tutorials' as TabType, label: '教程管理', icon: FileText, count: tutorials.length },
    { id: 'categories' as TabType, label: '分类管理', icon: FolderOpen, count: null },
    { id: 'admins' as TabType, label: '管理员', icon: Users, count: null },
    { id: 'settings' as TabType, label: '网站设置', icon: Settings, count: null },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      {/* 头部 */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
              <Shield className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800">管理员面板</h1>
              <p className="text-gray-500">管理网站内容和设置</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-xl transition-colors"
          >
            <LogOut className="w-5 h-5" />
            退出登录
          </button>
        </div>
      </div>

      <div className="flex gap-6">
        {/* 侧边栏 */}
        <aside className="w-64 flex-shrink-0">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden sticky top-24">
            <div className="p-4">
              <nav className="space-y-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                        activeTab === tab.id
                          ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md'
                          : 'hover:bg-gray-50 text-gray-700'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{tab.label}</span>
                      {tab.count !== null && (
                        <span className={`ml-auto text-xs px-2 py-1 rounded-full ${
                          activeTab === tab.id
                            ? 'bg-white/20 text-white'
                            : 'bg-gray-100 text-gray-500'
                        }`}>
                          {tab.count}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>
        </aside>

        {/* 主内容 */}
        <main className="flex-1">
          {activeTab === 'resources' && <ResourcesManager />}
          {activeTab === 'tutorials' && <TutorialsManager />}
          {activeTab === 'categories' && <CategoriesManager />}
          {activeTab === 'admins' && <AdminsManager />}
          {activeTab === 'settings' && <SettingsManager />}
        </main>
      </div>
    </div>
  );
};

// 资源管理器
const ResourcesManager: React.FC = () => {
  const navigate = useNavigate();
  const { resources, removeResource } = useData();

  const handleDelete = async (id: string, title: string) => {
    if (confirm(`确定删除 "${title}" 吗？`)) {
      await removeResource(id);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">资源管理</h2>
        <button
          onClick={() => navigate('/admin/add-resource')}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          添加资源
        </button>
      </div>

      <div className="space-y-3">
        {resources.map((resource) => (
          <div
            key={resource.id}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
                <Database className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">{resource.title}</h3>
                <p className="text-sm text-gray-500 truncate max-w-md">{resource.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate(`/admin/edit-resource/${resource.id}`)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <Edit2 className="w-5 h-5" />
              </button>
              <button
                onClick={() => handleDelete(resource.id, resource.title)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </div>
        ))}
      </div>

      {resources.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          暂无资源，点击添加按钮创建第一个资源
        </div>
      )}
    </div>
  );
};

// 教程管理器
const TutorialsManager: React.FC = () => {
  const navigate = useNavigate();
  const { tutorials, removeTutorial } = useData();

  const handleDelete = async (id: string, title: string) => {
    if (confirm(`确定删除 "${title}" 吗？`)) {
      await removeTutorial(id);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">教程管理</h2>
        <button
          onClick={() => navigate('/admin/add-tutorial')}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          添加教程
        </button>
      </div>

      <div className="space-y-3">
        {tutorials.map((tutorial) => (
          <div
            key={tutorial.id}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center">
                <FileText className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">{tutorial.title}</h3>
                <p className="text-sm text-gray-500 truncate max-w-md">{tutorial.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => navigate(`/admin/edit-tutorial/${tutorial.id}`)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <Edit2 className="w-5 h-5" />
              </button>
              <button
                onClick={() => handleDelete(tutorial.id, tutorial.title)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </div>
          </div>
        ))}
      </div>

      {tutorials.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          暂无教程，点击添加按钮创建第一个教程
        </div>
      )}
    </div>
  );
};

// 分类管理器
const CategoriesManager: React.FC = () => {
  const { sidebarItems, addSidebarItem, updateSidebarItem, removeSidebarItem } = useData();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editIcon, setEditIcon] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newIcon, setNewIcon] = useState('FolderOpen');

  const iconOptions = ['Bot', 'Code', 'Palette', 'Zap', 'BookOpen', 'FolderOpen', 'Star', 'Heart', 'Settings', 'Globe'];

  const handleSave = async (id: string) => {
    if (editName.trim()) {
      await updateSidebarItem(id, editName.trim(), editIcon);
    }
    setEditingId(null);
  };

  const handleAdd = async () => {
    if (newName.trim()) {
      await addSidebarItem(newName.trim(), newIcon);
      setNewName('');
      setNewIcon('FolderOpen');
      setShowAddForm(false);
    }
  };

  const handleDelete = async (id: string, name: string) => {
    if (confirm(`确定删除分类 "${name}" 吗？该分类下的所有资源也会被删除。`)) {
      await removeSidebarItem(id);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">分类管理</h2>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          添加分类
        </button>
      </div>

      {/* 添加表单 */}
      {showAddForm && (
        <div className="mb-6 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
          <h3 className="font-semibold text-gray-800 mb-4">添加新分类</h3>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              placeholder="分类名称"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500"
            />
            <select
              value={newIcon}
              onChange={(e) => setNewIcon(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500"
            >
              {iconOptions.map((icon) => (
                <option key={icon} value={icon}>{icon}</option>
              ))}
            </select>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleAdd}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700"
            >
              <Save className="w-4 h-4" />
              保存
            </button>
            <button
              onClick={() => {
                setShowAddForm(false);
                setNewName('');
              }}
              className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300"
            >
              <X className="w-4 h-4" />
              取消
            </button>
          </div>
        </div>
      )}

      {/* 分类列表 */}
      <div className="space-y-3">
        {sidebarItems.map((category) => {
          const IconComponent = getIconByName(category.icon);
          const isEditing = editingId === category.id;

          return (
            <div
              key={category.id}
              className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                  {IconComponent ? (
                    React.createElement(IconComponent, { className: 'w-5 h-5 text-purple-600' })
                  ) : (
                    <FolderOpen className="w-5 h-5 text-purple-600" />
                  )}
                </div>
                {isEditing ? (
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      className="px-3 py-1 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500"
                      autoFocus
                    />
                    <select
                      value={editIcon}
                      onChange={(e) => setEditIcon(e.target.value)}
                      className="px-3 py-1 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    >
                      {iconOptions.map((icon) => (
                        <option key={icon} value={icon}>{icon}</option>
                      ))}
                    </select>
                  </div>
                ) : (
                  <span className="font-semibold text-gray-800">{category.name}</span>
                )}
              </div>
              <div className="flex items-center gap-2">
                {isEditing ? (
                  <>
                    <button
                      onClick={() => handleSave(category.id)}
                      className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
                    >
                      <Save className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="p-2 text-gray-600 hover:bg-gray-200 rounded-lg"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => {
                        setEditingId(category.id);
                        setEditName(category.name);
                        setEditIcon(category.icon);
                      }}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                    >
                      <Edit2 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(category.id, category.name)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// 管理员管理
const AdminsManager: React.FC = () => {
  const { addAdmin, removeAdmin, getAdmins } = useData();
  const [admins, setAdmins] = useState<{ id: string; username: string }[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newUsername, setNewUsername] = useState('');
  const [newPassword, setNewPassword] = useState('');

  useEffect(() => {
    loadAdmins();
  }, []);

  const loadAdmins = async () => {
    const adminList = await getAdmins();
    setAdmins(adminList);
  };

  const handleAdd = async () => {
    if (newUsername.trim() && newPassword.trim()) {
      // 检查是否已存在
      if (admins.some(a => a.username === newUsername.trim())) {
        alert('用户名已存在');
        return;
      }
      await addAdmin(newUsername.trim(), newPassword.trim());
      await loadAdmins();
      setNewUsername('');
      setNewPassword('');
      setShowAddForm(false);
    }
  };

  const handleDelete = async (id: string, username: string) => {
    if (confirm(`确定删除管理员 "${username}" 吗？`)) {
      await removeAdmin(id);
      await loadAdmins();
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">管理员账号</h2>
        <button
          onClick={() => setShowAddForm(true)}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
          添加管理员
        </button>
      </div>

      {/* 添加表单 */}
      {showAddForm && (
        <div className="mb-6 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
          <h3 className="font-semibold text-gray-800 mb-4">添加新管理员</h3>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              placeholder="用户名"
              value={newUsername}
              onChange={(e) => setNewUsername(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500"
            />
            <input
              type="password"
              placeholder="密码"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              className="px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleAdd}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700"
            >
              <Save className="w-4 h-4" />
              保存
            </button>
            <button
              onClick={() => {
                setShowAddForm(false);
                setNewUsername('');
                setNewPassword('');
              }}
              className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300"
            >
              <X className="w-4 h-4" />
              取消
            </button>
          </div>
        </div>
      )}

      {/* 管理员列表 */}
      <div className="space-y-3">
        {admins.map((admin) => (
          <div
            key={admin.id}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-xl"
          >
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-lg bg-indigo-100 flex items-center justify-center">
                <Users className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-800">{admin.username}</h3>
                <p className="text-sm text-gray-500">
                  密码: ********
                </p>
              </div>
              {admin.id === '1' && (
                <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs font-medium rounded">
                  默认管理员
                </span>
              )}
            </div>
            <div>
              {admin.id !== '1' && (
                <button
                  onClick={() => handleDelete(admin.id, admin.username)}
                  className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// 网站设置
const SettingsManager: React.FC = () => {
  const { settings, updateSettings } = useData();
  const [siteName, setSiteName] = useState(settings?.site_name || '');
  const [siteDescription, setSiteDescription] = useState(settings?.site_description || '');

  useEffect(() => {
    if (settings) {
      setSiteName(settings.site_name);
      setSiteDescription(settings.site_description);
    }
  }, [settings]);

  const handleSave = async () => {
    await updateSettings({
      site_name: siteName.trim() || '资源导航站',
      site_description: siteDescription.trim()
    });
    alert('设置已保存');
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800">网站设置</h2>
        <button
          onClick={handleSave}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
        >
          <Save className="w-5 h-5" />
          保存设置
        </button>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">网站名称</label>
          <input
            type="text"
            value={siteName}
            onChange={(e) => setSiteName(e.target.value)}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500"
            placeholder="输入网站名称"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">网站描述</label>
          <textarea
            value={siteDescription}
            onChange={(e) => setSiteDescription(e.target.value)}
            rows={3}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 resize-none"
            placeholder="输入网站描述"
          />
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;

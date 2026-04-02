import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import {
  Bot, Search, ExternalLink,
  FolderOpen, Plus, Edit2, Trash2, ArrowRight
} from 'lucide-react';
import { getIconByName } from '../utils/iconUtils';
import { Resource } from '../lib/supabase';

interface ResourcesProps {
  onAddResource?: () => void;
}

export const Resources: React.FC<ResourcesProps> = ({ onAddResource }) => {
  const navigate = useNavigate();
  const { sidebarItems, resources, isAdmin, removeResource } = useData();
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredResources = resources.filter(r => {
    const matchCategory = !selectedCategory || r.category_id === selectedCategory;
    const matchSearch = !searchTerm ||
      r.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (r.description?.toLowerCase().includes(searchTerm.toLowerCase())) ||
      r.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchCategory && matchSearch;
  });

  const groupedResources = sidebarItems.map(category => ({
    ...category,
    items: filteredResources.filter(r => r.category_id === category.id)
  })).filter(c => c.items.length > 0 || !searchTerm);

  const handleDelete = async (e: React.MouseEvent, resource: Resource) => {
    e.stopPropagation();
    if (confirm(`确定删除 "${resource.title}" 吗？`)) {
      await removeResource(resource.id);
    }
  };

  return (
    <div className="flex gap-6">
      {/* 侧边栏 */}
      <aside className="w-64 flex-shrink-0">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden sticky top-24">
          <div className="p-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-800 flex items-center gap-2">
              <FolderOpen className="w-5 h-5 text-indigo-500" />
              分类导航
            </h3>
          </div>
          <div className="p-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                !selectedCategory
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md'
                  : 'hover:bg-gray-50 text-gray-700'
              }`}
            >
              <span className="text-lg">📚</span>
              <span className="font-medium">全部资源</span>
            </button>

            {sidebarItems.map((category) => {
              const IconComponent = getIconByName(category.icon);
              const count = resources.filter(r => r.category_id === category.id).length;
              return (
                <div key={category.id} className="relative group">
                  <button
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-md'
                        : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    {IconComponent && <IconComponent className="w-5 h-5" />}
                    <span className="font-medium">{category.name}</span>
                    <span className={`ml-auto text-xs px-2 py-1 rounded-full ${
                      selectedCategory === category.id
                        ? 'bg-white/20 text-white'
                        : 'bg-gray-100 text-gray-500'
                    }`}>
                      {count}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </aside>

      {/* 主内容 */}
      <main className="flex-1 min-w-0">
        {/* 搜索栏 */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-6">
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="搜索资源名称、描述或标签..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              />
            </div>
            {isAdmin && onAddResource && (
              <button
                onClick={onAddResource}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium rounded-xl hover:shadow-lg transition-all"
              >
                <Plus className="w-5 h-5" />
                添加资源
              </button>
            )}
          </div>
        </div>

        {/* 资源列表 */}
        {searchTerm ? (
          // 搜索结果视图
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-800">
              搜索结果: {filteredResources.length} 个资源
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredResources.map((resource) => (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                  onView={() => navigate(`/resource/${resource.id}`)}
                  onEdit={isAdmin ? () => navigate(`/admin/edit-resource/${resource.id}`) : undefined}
                  onDelete={isAdmin ? (e) => handleDelete(e, resource) : undefined}
                />
              ))}
            </div>
          </div>
        ) : selectedCategory ? (
          // 分类视图
          <div className="space-y-4">
            {groupedResources.map((group) => (
              <div key={group.id}>
                <div className="flex items-center gap-3 mb-4">
                  {getIconByName(group.icon) && (
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                      {React.createElement(getIconByName(group.icon)!, { className: 'w-5 h-5 text-white' })}
                    </div>
                  )}
                  <h2 className="text-xl font-bold text-gray-800">{group.name}</h2>
                  <span className="text-sm text-gray-500">{group.items.length} 个资源</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
                  {group.items.map((resource) => (
                    <ResourceCard
                      key={resource.id}
                      resource={resource}
                      onView={() => navigate(`/resource/${resource.id}`)}
                      onEdit={isAdmin ? () => navigate(`/admin/edit-resource/${resource.id}`) : undefined}
                      onDelete={isAdmin ? (e) => handleDelete(e, resource) : undefined}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          // 全部视图
          <div className="space-y-8">
            {groupedResources.map((group) => (
              <div key={group.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div
                  className="p-4 border-b border-gray-100 flex items-center justify-between cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => setSelectedCategory(group.id)}
                >
                  <div className="flex items-center gap-3">
                    {getIconByName(group.icon) && (
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center">
                        {React.createElement(getIconByName(group.icon)!, { className: 'w-5 h-5 text-white' })}
                      </div>
                    )}
                    <h2 className="text-lg font-bold text-gray-800">{group.name}</h2>
                    <span className="text-sm text-gray-500">{group.items.length} 个资源</span>
                  </div>
                  <div className="flex items-center gap-2 text-indigo-600">
                    <span className="text-sm font-medium">查看全部</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
                <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {group.items.slice(0, 3).map((resource) => (
                    <ResourceCard
                      key={resource.id}
                      resource={resource}
                      onView={() => navigate(`/resource/${resource.id}`)}
                      onEdit={isAdmin ? () => navigate(`/admin/edit-resource/${resource.id}`) : undefined}
                      onDelete={isAdmin ? (e) => handleDelete(e, resource) : undefined}
                      compact
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredResources.length === 0 && (
          <div className="text-center py-16 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">暂无资源</h3>
            <p className="text-gray-500">
              {searchTerm ? '尝试其他关键词搜索' : '点击"添加资源"开始添加'}
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

interface ResourceCardProps {
  resource: Resource;
  onView: () => void;
  onEdit?: () => void;
  onDelete?: (e: React.MouseEvent) => void;
  compact?: boolean;
}

const ResourceCard: React.FC<ResourceCardProps> = ({
  resource,
  onView,
  onEdit,
  onDelete,
  compact
}) => {
  const IconComponent = getIconByName(resource.icon);

  return (
    <div
      className={`bg-white rounded-xl border border-gray-100 p-4 cursor-pointer hover:shadow-lg hover:border-indigo-200 transition-all group ${
        compact ? '' : 'hover:scale-[1.02]'
      }`}
      onClick={onView}
    >
      <div className="flex items-start gap-3 mb-3">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center flex-shrink-0">
          {IconComponent ? (
            React.createElement(IconComponent, { className: 'w-6 h-6 text-indigo-600' })
          ) : (
            <Bot className="w-6 h-6 text-indigo-600" />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-800 group-hover:text-indigo-600 transition-colors truncate">
            {resource.title}
          </h3>
          <p className={`text-sm text-gray-500 mt-1 ${compact ? 'line-clamp-2' : ''}`}>
            {resource.description}
          </p>
        </div>
      </div>

      {!compact && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {resource.tags.slice(0, 3).map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-lg"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between pt-3 border-t border-gray-100">
        <div className="flex gap-1">
          {onEdit && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onEdit();
              }}
              className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all"
            >
              <Edit2 className="w-4 h-4" />
            </button>
          )}
          {onDelete && (
            <button
              onClick={onDelete}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>
        {resource.url && (
          <span className="flex items-center gap-1 text-xs text-indigo-600 font-medium">
            <ExternalLink className="w-3 h-3" />
            访问
          </span>
        )}
      </div>
    </div>
  );
};

export default Resources;

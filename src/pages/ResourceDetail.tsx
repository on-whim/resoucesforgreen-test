import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  ArrowLeft, ExternalLink, Edit2, Calendar, Tag, Clock
} from 'lucide-react';
import { getIconByName } from '../utils/iconUtils';

export const ResourceDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { resources, sidebarItems, isAdmin } = useData();

  const resource = resources.find(r => r.id === id);

  if (!resource) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">资源不存在</h2>
        <button
          onClick={() => navigate('/resources')}
          className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
        >
          返回资源列表
        </button>
      </div>
    );
  }

  const category = sidebarItems.find(s => s.id === resource.category_id);
  const IconComponent = getIconByName(resource.icon);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* 返回按钮 */}
      <button
        onClick={() => navigate('/resources')}
        className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        返回资源列表
      </button>

      {/* 头部信息 */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6">
        <div className="flex items-start gap-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center flex-shrink-0 shadow-lg">
            {IconComponent ? (
              React.createElement(IconComponent, { className: 'w-10 h-10 text-white' })
            ) : (
              <span className="text-4xl">🔧</span>
            )}
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              {category && (
                <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-sm font-medium rounded-full">
                  {category.name}
                </span>
              )}
              {resource.url && (
                <a
                  href={resource.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full hover:bg-green-200 transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                  访问网站
                </a>
              )}
            </div>

            <h1 className="text-3xl font-bold text-gray-800 mb-3">{resource.title}</h1>
            <p className="text-lg text-gray-600 mb-4">{resource.description}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {resource.tags.map((tag, index) => (
                <span
                  key={index}
                  className="flex items-center gap-1 px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-lg"
                >
                  <Tag className="w-3 h-3" />
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                创建于 {formatDate(resource.created_at)}
              </span>
              {resource.updated_at !== resource.created_at && (
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  更新于 {formatDate(resource.updated_at)}
                </span>
              )}
              {isAdmin && (
                <button
                  onClick={() => navigate(`/admin/edit-resource/${resource.id}`)}
                  className="flex items-center gap-1 text-blue-600 hover:text-blue-700 font-medium"
                >
                  <Edit2 className="w-4 h-4" />
                  编辑资源
                </button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* 跳转按钮 */}
      {resource.url && (
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 mb-6 text-center">
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-white text-lg font-semibold hover:scale-105 transition-transform"
          >
            <ExternalLink className="w-6 h-6" />
            立即访问 {resource.title}
          </a>
        </div>
      )}

      {/* 详细内容 */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <h2 className="text-xl font-bold text-gray-800 mb-6 pb-4 border-b border-gray-100">
          详细介绍
        </h2>
        <div className="prose prose-lg max-w-none prose-headings:text-gray-800 prose-p:text-gray-600 prose-a:text-indigo-600 prose-a:no-underline hover:prose-a:underline prose-code:text-indigo-600 prose-code:bg-indigo-50 prose-code:px-2 prose-code:py-1 prose-code:rounded prose-pre:bg-gray-900 prose-pre:text-gray-100">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {resource.detailed_content || resource.description || ''}
          </ReactMarkdown>
        </div>
      </div>
    </div>
  );
};

export default ResourceDetail;

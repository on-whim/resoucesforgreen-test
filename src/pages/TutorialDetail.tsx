import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import {
  ArrowLeft, Edit2, Calendar, Tag, Clock, FileText, Share2
} from 'lucide-react';
import { getIconByName } from '../utils/iconUtils';

export const TutorialDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { tutorials, isAdmin } = useData();

  const tutorial = tutorials.find(t => t.id === id);

  if (!tutorial) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">教程不存在</h2>
        <button
          onClick={() => navigate('/tutorials')}
          className="px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
        >
          返回教程列表
        </button>
      </div>
    );
  }

  const IconComponent = getIconByName(tutorial.icon);

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: tutorial.title,
        text: tutorial.description,
        url: window.location.href
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('链接已复制到剪贴板');
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* 返回按钮 */}
      <button
        onClick={() => navigate('/tutorials')}
        className="flex items-center gap-2 text-gray-600 hover:text-indigo-600 mb-6 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        返回教程列表
      </button>

      {/* 头部信息 */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 mb-6">
        <div className="flex items-start gap-6">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center flex-shrink-0 shadow-lg">
            {IconComponent ? (
              React.createElement(IconComponent, { className: 'w-10 h-10 text-white' })
            ) : (
              <FileText className="w-10 h-10 text-white" />
            )}
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className="px-3 py-1 bg-orange-100 text-orange-700 text-sm font-medium rounded-full">
                {tutorial.category}
              </span>
            </div>

            <h1 className="text-3xl font-bold text-gray-800 mb-3">{tutorial.title}</h1>
            <p className="text-lg text-gray-600 mb-4">{tutorial.description}</p>

            <div className="flex flex-wrap gap-2 mb-4">
              {tutorial.tags.map((tag, index) => (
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
                创建于 {formatDate(tutorial.created_at)}
              </span>
              {tutorial.updated_at !== tutorial.created_at && (
                <span className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  更新于 {formatDate(tutorial.updated_at)}
                </span>
              )}
              {isAdmin && (
                <button
                  onClick={() => navigate(`/admin/edit-tutorial/${tutorial.id}`)}
                  className="flex items-center gap-1 text-blue-600 hover:text-blue-700 font-medium"
                >
                  <Edit2 className="w-4 h-4" />
                  编辑教程
                </button>
              )}
              <button
                onClick={handleShare}
                className="flex items-center gap-1 text-gray-600 hover:text-indigo-600 font-medium ml-auto"
              >
                <Share2 className="w-4 h-4" />
                分享
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 教程正文 */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="prose prose-lg max-w-none
          prose-headings:text-gray-800 prose-headings:font-bold
          prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4 prose-h2:pb-2 prose-h2:border-b prose-h2:border-gray-100
          prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-3
          prose-p:text-gray-600 prose-p:leading-relaxed prose-p:my-4
          prose-a:text-indigo-600 prose-a:no-underline hover:prose-a:underline
          prose-code:text-indigo-600 prose-code:bg-indigo-50 prose-code:px-2 prose-code:py-1 prose-code:rounded prose-code:text-sm prose-code:before:content-none prose-code:after:content-none
          prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:rounded-xl prose-pre:p-5 prose-pre:overflow-x-auto
          prose-pre:my-6
          prose-blockquote:border-l-4 prose-blockquote:border-indigo-500 prose-blockquote:bg-indigo-50 prose-blockquote:py-2 prose-blockquote:px-4 prose-blockquote:rounded-r-lg prose-blockquote:not-italic
          prose-ul:text-gray-600 prose-ol:text-gray-600
          prose-li:my-2
          prose-strong:text-gray-800 prose-strong:font-semibold
          prose-img:rounded-xl prose-img:shadow-lg
          prose-table:text-sm
          prose-th:bg-gray-50 prose-th:px-4 prose-th:py-2 prose-th:text-gray-700 prose-th:font-semibold
          prose-td:px-4 prose-td:py-2 prose-td:text-gray-600
          prose-hr:border-gray-200">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {tutorial.content}
          </ReactMarkdown>
        </div>
      </div>

      {/* 底部导航 */}
      <div className="mt-8 flex justify-between">
        <button
          onClick={() => navigate('/tutorials')}
          className="flex items-center gap-2 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          返回教程列表
        </button>
      </div>
    </div>
  );
};

export default TutorialDetail;

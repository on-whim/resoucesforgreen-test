import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import {
  Database, BookOpen, ArrowRight, Sparkles, Zap, Users, Star
} from 'lucide-react';
import { getIconByName } from '../utils/iconUtils';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const { settings, sidebarItems, resources, tutorials } = useData();

  // 默认网站名称
  const siteName = settings?.site_name || '资源导航站';
  const siteDescription = settings?.site_description || '精选优质资源推荐与学习教程';

  const stats = [
    { label: '资源总数', value: resources.length, icon: Database },
    { label: '教程数量', value: tutorials.length, icon: BookOpen },
    { label: '分类数量', value: sidebarItems.length, icon: Star },
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium mb-6">
          <Sparkles className="w-4 h-4" />
          精选优质资源推荐
        </div>
        <h1 className="text-5xl font-bold text-gray-800 mb-6">
          欢迎来到 <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">{siteName}</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          {siteDescription}
        </p>
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={() => navigate('/resources')}
            className="flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold rounded-2xl hover:shadow-xl hover:scale-105 transition-all"
          >
            <Database className="w-5 h-5" />
            浏览资源
            <ArrowRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => navigate('/tutorials')}
            className="flex items-center gap-2 px-8 py-4 bg-white text-gray-700 font-semibold rounded-2xl border border-gray-200 hover:border-indigo-300 hover:shadow-lg transition-all"
          >
            <BookOpen className="w-5 h-5" />
            学习教程
          </button>
        </div>
      </section>

      {/* 统计卡片 */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div
              key={index}
              className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg hover:border-indigo-200 transition-all"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center shadow-lg">
                  <Icon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                  <p className="text-gray-500">{stat.label}</p>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* 功能介绍 */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 资源导航 */}
        <div
          onClick={() => navigate('/resources')}
          className="group bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-indigo-200 transition-all cursor-pointer"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <Database className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-800">资源导航</h3>
              <p className="text-gray-500">精选优质工具推荐</p>
            </div>
          </div>
          <div className="space-y-3">
            {sidebarItems.slice(0, 4).map((item) => {
              const IconComponent = getIconByName(item.icon);
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  {IconComponent && (
                    <div className="w-8 h-8 rounded-lg bg-indigo-100 flex items-center justify-center">
                      <IconComponent className="w-4 h-4 text-indigo-600" />
                    </div>
                  )}
                  <span className="text-gray-700 font-medium">{item.name}</span>
                  <span className="ml-auto text-sm text-gray-400">
                    {resources.filter(r => r.category_id === item.id).length} 个
                  </span>
                </div>
              );
            })}
          </div>
          <div className="flex items-center gap-2 mt-6 text-indigo-600 font-medium group-hover:translate-x-2 transition-transform">
            <span>探索更多资源</span>
            <ArrowRight className="w-5 h-5" />
          </div>
        </div>

        {/* 教程中心 */}
        <div
          onClick={() => navigate('/tutorials')}
          className="group bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-xl hover:border-orange-200 transition-all cursor-pointer"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
              <BookOpen className="w-8 h-8 text-white" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-800">教程中心</h3>
              <p className="text-gray-500">系统化学习指南</p>
            </div>
          </div>
          <div className="space-y-3">
            {tutorials.slice(0, 4).map((tutorial) => (
              <div
                key={tutorial.id}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-orange-100 flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-orange-600" />
                </div>
                <span className="text-gray-700 font-medium truncate">{tutorial.title}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 mt-6 text-orange-600 font-medium group-hover:translate-x-2 transition-transform">
            <span>开始学习</span>
            <ArrowRight className="w-5 h-5" />
          </div>
        </div>
      </section>

      {/* 特色功能 */}
      <section className="py-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center">为什么选择我们</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center p-6">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
              <Zap className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">精选推荐</h3>
            <p className="text-gray-500">精心筛选优质资源，避免信息过载</p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-4">
              <BookOpen className="w-8 h-8 text-purple-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">系统教程</h3>
            <p className="text-gray-500">Markdown格式教程，清晰易读</p>
          </div>
          <div className="text-center p-6">
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-blue-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">社区共建</h3>
            <p className="text-gray-500">开放编辑，共同维护资源库</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

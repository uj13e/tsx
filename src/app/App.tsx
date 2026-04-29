import { useState } from 'react';
import {
  Home,
  Search,
  Plus,
  CircleDot,
  GitPullRequest,
  Star,
  ChevronRight,
  ArrowLeft,
  BookOpen,
  CheckCircle,
  FolderKanban
} from 'lucide-react';
import { Card } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Button } from './components/ui/button';

type Page = 'home' | 'issues' | 'pullRequests' | 'starred' | 'projects';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const workItems = [
    {
      icon: FolderKanban,
      label: '私のプロジェクト',
      description: '自分が作成・参加しているプロジェクト',
      count: 4,
      color: 'bg-purple-600',
      page: 'projects' as Page
    },
    {
      icon: CircleDot,
      label: 'やること（Issue）',
      description: 'バグや新機能の要望を管理',
      count: 5,
      color: 'bg-green-600',
      page: 'issues' as Page
    },
    {
      icon: GitPullRequest,
      label: 'コードの変更（PR）',
      description: '自分や他の人の変更を確認',
      count: 3,
      color: 'bg-blue-600',
      page: 'pullRequests' as Page
    },
    {
      icon: Star,
      label: 'お気に入り',
      description: 'よく使うプロジェクト',
      count: 12,
      color: 'bg-yellow-600',
      page: 'starred' as Page
    },
  ];

  const projectsList = [
    { id: 1, name: 'my-first-website', description: '初めて作ったウェブサイト', status: '進行中', tasks: 8 },
    { id: 2, name: 'todo-app', description: 'TODOリスト管理アプリ', status: '完了', tasks: 12 },
    { id: 3, name: 'portfolio', description: '自分のポートフォリオサイト', status: '進行中', tasks: 5 },
    { id: 4, name: 'learning-javascript', description: 'JavaScript学習用プロジェクト', status: '進行中', tasks: 15 },
  ];

  const issuesList = [
    { id: 1, title: 'ログインできないバグを修正', status: '対応中', isNew: true },
    { id: 2, title: 'ダークモードを追加したい', status: '未対応', isNew: false },
    { id: 3, title: '使い方の説明を追加', status: '未対応', isNew: false },
  ];

  const pullRequestsList = [
    { id: 1, title: 'ダークモード機能の追加', status: '確認待ち' },
    { id: 2, title: 'ログインバグの修正', status: '承認済み' },
  ];

  const starredList = [
    { name: 'my-first-project', description: '初めて作ったプロジェクト' },
    { name: 'learning-react', description: 'React学習用' },
    { name: 'todo-app', description: 'TODOアプリ' },
  ];

  const renderDetailPage = () => {
    const currentItem = workItems.find(item => item.page === currentPage);
    const pageTitle = currentItem?.label || '';

    return (
      <div className="size-full bg-white text-slate-900 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="sticky top-0 z-50 bg-blue-600 text-white shadow-md">
          <div className="px-4 py-4">
            <div className="flex items-center gap-3 mb-2">
              <Button
                variant="ghost"
                size="icon"
                className="size-10 hover:bg-blue-700 text-white"
                onClick={() => setCurrentPage('home')}
              >
                <ArrowLeft className="size-6" />
              </Button>
              <h1 className="text-xl font-bold">{pageTitle}</h1>
            </div>
            <p className="text-sm text-blue-100 ml-14">{currentItem?.description}</p>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto bg-slate-50 px-4 py-4 space-y-3">
          {currentPage === 'projects' && projectsList.map((project) => (
            <Card key={project.id} className="p-5 bg-white border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <FolderKanban className="size-6 text-purple-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900 text-base">{project.name}</h3>
                    <p className="text-sm text-slate-600 mt-1">{project.description}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge className={`${
                        project.status === '進行中' ? 'bg-blue-100 text-blue-800' : 'bg-green-100 text-green-800'
                      } hover:bg-opacity-80`}>
                        {project.status}
                      </Badge>
                      <span className="text-xs text-slate-500">{project.tasks}個のタスク</span>
                    </div>
                  </div>
                  <ChevronRight className="size-5 text-slate-400 mt-1" />
                </div>
              </div>
            </Card>
          ))}

          {currentPage === 'issues' && issuesList.map((issue) => (
            <Card key={issue.id} className="p-5 bg-white border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CircleDot className="size-6 text-green-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900 text-base">{issue.title}</h3>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge className={`${
                        issue.status === '対応中' ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-700'
                      } hover:bg-opacity-80`}>
                        {issue.status}
                      </Badge>
                      {issue.isNew && (
                        <Badge className="bg-red-100 text-red-800">新着</Badge>
                      )}
                    </div>
                  </div>
                  <ChevronRight className="size-5 text-slate-400 mt-1" />
                </div>
              </div>
            </Card>
          ))}

          {currentPage === 'pullRequests' && pullRequestsList.map((pr) => (
            <Card key={pr.id} className="p-5 bg-white border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <GitPullRequest className="size-6 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900 text-base">{pr.title}</h3>
                    <Badge className={`mt-2 ${
                      pr.status === '承認済み' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {pr.status}
                    </Badge>
                  </div>
                  <ChevronRight className="size-5 text-slate-400 mt-1" />
                </div>
              </div>
            </Card>
          ))}

          {currentPage === 'starred' && starredList.map((repo, index) => (
            <Card key={index} className="p-5 bg-white border-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-start gap-3">
                <Star className="size-6 text-yellow-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <h3 className="font-semibold text-slate-900 text-base">{repo.name}</h3>
                  <p className="text-sm text-slate-600 mt-1">{repo.description}</p>
                </div>
                <ChevronRight className="size-5 text-slate-400 mt-1" />
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  };

  if (currentPage !== 'home') {
    return renderDetailPage();
  }

  return (
    <div className="size-full bg-white text-slate-900 overflow-hidden flex flex-col">
      {/* Header */}
      <div className="sticky top-0 z-50 bg-blue-600 text-white shadow-md">
        <div className="px-4 py-5">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-2xl font-bold">GitHub</h1>
            <Button
              variant="ghost"
              size="icon"
              className="size-10 rounded-full hover:bg-blue-700 text-white"
            >
              <Search className="size-6" />
            </Button>
          </div>
          <p className="text-sm text-blue-100">あなたのプロジェクト管理</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto bg-slate-50 px-4 py-6 space-y-6">
        {/* Welcome Message */}
        <Card className="p-5 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
          <div className="flex items-start gap-3">
            <div className="size-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
              <BookOpen className="size-6 text-white" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 mb-1">ようこそ！</h2>
              <p className="text-sm text-slate-700">
                ここでプロジェクトの作業を管理できます。<br />
                下のメニューから始めましょう。
              </p>
            </div>
          </div>
        </Card>

        {/* Work Section */}
        <div className="space-y-3">
          <h2 className="text-lg font-bold text-slate-900">メニュー</h2>
          <div className="space-y-3">
            {workItems.map((item, index) => (
              <Card
                key={index}
                onClick={() => setCurrentPage(item.page)}
                className="group bg-white border-slate-200 hover:border-blue-300 hover:shadow-md transition-all cursor-pointer"
              >
                <div className="p-5">
                  <div className="flex items-center gap-4 mb-3">
                    <div className={`${item.color} rounded-xl p-3`}>
                      <item.icon className="size-7 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-slate-900 text-base mb-1">{item.label}</h3>
                      <p className="text-sm text-slate-600">{item.description}</p>
                    </div>
                    <ChevronRight className="size-6 text-slate-400 group-hover:text-blue-600 transition-colors" />
                  </div>
                  {item.count > 0 && (
                    <div className="flex items-center gap-2 pl-16">
                      <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200">
                        {item.count}件
                      </Badge>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Start Guide */}
        <Card className="p-5 bg-slate-100 border-slate-300">
          <div className="space-y-3">
            <h3 className="font-bold text-slate-900 flex items-center gap-2">
              <CheckCircle className="size-5 text-green-600" />
              使い方のヒント
            </h3>
            <ul className="space-y-2 text-sm text-slate-700">
              <li className="flex gap-2">
                <span className="text-purple-600">•</span>
                <span><strong>私のプロジェクト</strong>で、自分の全プロジェクトを一覧できます</span>
              </li>
              <li className="flex gap-2">
                <span className="text-green-600">•</span>
                <span><strong>Issue</strong>は、バグや新機能のアイデアを記録する場所です</span>
              </li>
              <li className="flex gap-2">
                <span className="text-blue-600">•</span>
                <span><strong>PR</strong>は、コードの変更を確認・承認する場所です</span>
              </li>
              <li className="flex gap-2">
                <span className="text-yellow-600">•</span>
                <span><strong>お気に入り</strong>で、よく使うプロジェクトにすぐアクセスできます</span>
              </li>
            </ul>
          </div>
        </Card>

        <div className="pb-6"></div>
      </div>

      {/* Bottom Navigation */}
      <div className="sticky bottom-0 z-50 bg-white border-t border-slate-200 shadow-lg">
        <div className="grid grid-cols-2 gap-2 px-3 py-3">
          <Button className="bg-blue-600 hover:bg-blue-700 text-white py-6 text-base font-semibold rounded-xl">
            <Plus className="size-5 mr-2" />
            新規作成
          </Button>
          <Button
            variant="outline"
            className="border-2 border-slate-300 hover:bg-slate-100 text-slate-700 py-6 text-base font-semibold rounded-xl"
          >
            <Search className="size-5 mr-2" />
            検索
          </Button>
        </div>
      </div>
    </div>
  );
}

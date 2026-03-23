import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Analysis from './pages/Analysis';

// 사이드바 메뉴 컴포넌트 (현재 페이지 표시 기능 추가)
function Sidebar() {
  const location = useLocation(); // 현재 주소 알아내기

  const getLinkClass = (path: string) => {
    const baseClass = "block px-4 py-3 rounded-lg transition mb-2 font-medium";
    const activeClass = "bg-blue-600 text-white shadow-lg shadow-blue-900/30";
    const inactiveClass = "text-slate-400 hover:bg-slate-800 hover:text-white";

    return location.pathname === path ? `${baseClass} ${activeClass}` : `${baseClass} ${inactiveClass}`;
  };

  return (
    <aside className="w-64 bg-slate-900 text-white p-6 hidden md:block flex-shrink-0">
      <h1 className="text-2xl font-bold mb-10 text-blue-400">🤖 BGH Bot</h1>
      <nav>
        {/* Link 태그를 써야 페이지가 깜빡이지 않고 넘어갑니다 */}
        <Link to="/" className={getLinkClass('/')}>
          📊 대시보드
        </Link>
        <Link to="/analysis" className={getLinkClass('/analysis')}>
          ☁️ 키워드 분석
        </Link>
        <div className="border-t border-slate-800 my-4"></div>
        <a href="#" className="block px-4 py-3 text-slate-400 hover:bg-slate-800 rounded-lg">
          ⚙️ 설정
        </a>
      </nav>
    </aside>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-screen bg-[#f3f4f6]">
        {/* 사이드바 (고정) */}
        <Sidebar />

        {/* 메인 컨텐츠 영역 (페이지에 따라 바뀜) */}
        <main className="flex-1 p-8 overflow-y-auto h-screen">
          <Routes>
            {/* 주소창이 '/' 일 때 -> Dashboard 보여줌 */}
            <Route path="/" element={<Dashboard />} />
            
            {/* 주소창이 '/analysis' 일 때 -> Analysis 보여줌 */}
            <Route path="/analysis" element={<Analysis />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
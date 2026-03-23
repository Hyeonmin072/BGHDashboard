import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import type { ChatSummary } from '../types';
import ActivityChart from '../components/ActivityChart';
import PredictionChart from '../components/PredictionChart';

export default function Dashboard() {
  const [summaries, setSummaries] = useState<ChatSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSummaries = async () => {
      try {
        const { data } = await supabase
          .from('chat_summaries')
          .select('*')
          .order('created_at', { ascending: false });
        if (data) setSummaries(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchSummaries();
  }, []);

  useEffect(() => {
    const fetchSummaries = async () => {
      try {
        const { data } = await supabase
          .from('chat_summaries')
          .select('*')
          .order('created_at', { ascending: false });
        if (data) setSummaries(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchSummaries();
  }, []);

  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-800 mb-6">📊 대시보드 개요</h2>
      
      {/* ✅ [추가] 1. 예측 차트 (가장 상단 배치) */}
      <div className="mb-8">
        <PredictionChart />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* 2. 활동량 차트 */}
        <div className="h-[350px]">
           <ActivityChart data={summaries} />
        </div>
        
        {/* 3. 요약 리스트 */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden h-[350px] overflow-y-auto">
          <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
            <h3 className="text-lg font-bold text-slate-800">📋 최근 타임라인</h3>
          </div>
          <div className="divide-y divide-gray-100">
            {loading ? (
              <div className="p-8 text-center text-gray-400">로딩 중...</div>
            ) : (
              summaries.map((item) => (
                <div key={item.id} className="p-6 hover:bg-blue-50/50 transition">
                  <div className="flex justify-between mb-2">
                    <span className="font-bold text-slate-700">#{item.channel_name}</span>
                    <span className="text-sm text-gray-400">{new Date(item.created_at).toLocaleString()}</span>
                  </div>
                  <p className="text-slate-600">{item.summary}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
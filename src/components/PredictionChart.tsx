import { useEffect, useState } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import { supabase } from '../lib/supabaseClient';
import type { ChatPrediction } from '../types';

export default function PredictionChart() {
  const [data, setData] = useState<any[]>([]);
  const [users, setUsers] = useState<string[]>([]);

  // DB 데이터를 차트용 데이터로 변환하는 함수
  const processData = (rawData: ChatPrediction[]) => {
    if (rawData.length === 0) return [];

    // 데이터에 등장하는 모든 유저 이름 수집 (범례 표시용)
    const allUsers = new Set<string>();
    rawData.forEach(row => {
      if (row.predictions) {
        Object.keys(row.predictions).forEach(user => allUsers.add(user));
      }
    });
    setUsers(Array.from(allUsers));

    // 차트 데이터로 변환 (과거 -> 최신 순 정렬)
    return rawData
      .slice()
      .reverse()
      .map(item => {
        const timeLabel = new Date(item.created_at).toLocaleTimeString('ko-KR', {
          hour: '2-digit', minute: '2-digit'
        });
        
        // { name: "14:00", "홍길동": 85, "김철수": 10 } 형태
        const point: any = { name: timeLabel };
        if (item.predictions) {
          Object.entries(item.predictions).forEach(([user, prob]) => {
            point[user] = Number((prob * 100).toFixed(1)); // % 단위 변환
          });
        }
        return point;
      });
  };

  useEffect(() => {
    // 1. 초기 데이터 가져오기
    const fetchPredictions = async () => {
      const { data: rawData } = await supabase
        .from('chat_predictions')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(12); // 최근 12개 포인트

      if (rawData) {
        setData(processData(rawData));
      }
    };

    fetchPredictions();

    // 2. 실시간 구독 (봇이 데이터를 넣으면 즉시 반응)
    const channel = supabase
      .channel('realtime-predictions')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'chat_predictions' },
        (payload) => {
          const newPrediction = payload.new as ChatPrediction;
          setData(prevData => {
            const newDataPoint = processData([newPrediction])[0];
            // 기존 데이터 뒤에 붙이고, 12개가 넘으면 가장 오래된 것 제거 (슬라이딩)
            const updated = [...prevData, newDataPoint];
            return updated.length > 12 ? updated.slice(1) : updated;
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // 그래프 색상 팔레트
  const colors = ["#8884d8", "#82ca9d", "#ffc658", "#ff7300", "#0088fe", "#00C49F"];

  return (
    <div className="h-[400px] w-full bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
      <h3 className="text-lg font-bold text-slate-800 mb-2">🔮 실시간 채팅 활성화 예보</h3>
      <p className="text-sm text-slate-500 mb-6">AI가 예측한 향후 1시간 내 채팅 확률 변화입니다.</p>
      
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
          <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <YAxis unit="%" tick={{ fontSize: 12, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
          <Tooltip 
            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
          />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />
          
          {/* 유저 수만큼 라인 동적 생성 */}
          {users.map((user, index) => (
            <Line
              key={user}
              type="monotone"
              dataKey={user}
              stroke={colors[index % colors.length]}
              strokeWidth={2}
              dot={{ r: 4, strokeWidth: 0 }}
              activeDot={{ r: 6 }}
              isAnimationActive={false} // 실시간 업데이트 시 깜빡임 방지
            />
          ))}
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
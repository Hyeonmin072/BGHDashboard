import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
  } from 'recharts';
  import type { ChatSummary } from '../types';
  
  interface ActivityChartProps {
    data: ChatSummary[];
  }
  
  export default function ActivityChart({ data }: ActivityChartProps) {
    // 차트용 데이터 가공 (날짜 포맷 등을 예쁘게)
    const chartData = data
      .slice(0, 7) // 최근 7개만 보여주기
      .reverse()   // 과거 -> 현재 순으로 정렬
      .map((item) => ({
        name: new Date(item.created_at).toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' }),
        count: item.message_count || 0,
        channel: item.channel_name,
      }));
  
    return (
      <div className="h-[300px] w-full bg-white p-4 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-gray-500 text-sm font-semibold mb-4">📊 최근 대화량 분석</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis 
              dataKey="name" 
              tick={{ fontSize: 12, fill: '#94a3b8' }} 
              axisLine={false}
              tickLine={false}
            />
            <YAxis 
              tick={{ fontSize: 12, fill: '#94a3b8' }} 
              axisLine={false}
              tickLine={false}
            />
            <Tooltip 
              contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              cursor={{ fill: '#f1f5f9' }}
            />
            <Bar 
              dataKey="count" 
              fill="#3b82f6" 
              radius={[4, 4, 0, 0]} 
              barSize={40}
              name="메시지 수"
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    );
  }
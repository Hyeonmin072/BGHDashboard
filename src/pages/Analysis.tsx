import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabaseClient';
import type { ChatMessage } from '../types'; // 아까 만든 타입
import WordCloudView from '../components/WordCloudView';

export default function Analysis() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMessages = async () => {
      try {
        setLoading(true);
        const { data, error } = await supabase
          .from('chats')
          .select('id, content, created_at, user_name')
          .order('created_at', { ascending: false })
          .limit(5000); 

        if (error) throw error;
        if (data) setMessages(data);
        
      } catch (error) {
        console.error('채팅 로그 불러오기 실패:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
  }, []);

  return (
    <div>
      <h2 className="text-3xl font-bold text-slate-800 mb-2">☁️ 키워드 분석</h2>
      <p className="text-slate-500 mb-8">
        최근 대화 로그 {messages.length}건을 분석하여 많이 사용된 단어를 보여줍니다.
      </p>
      
      {loading ? (
        <div className="text-center py-20 text-gray-500">데이터를 불러오는 중...</div>
      ) : (
        // textField="content" -> chats 테이블의 content 컬럼을 분석해라!
        <WordCloudView data={messages} textField="content" />
      )}
    </div>
  );
}
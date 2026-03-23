export interface ChatSummary {
    id: number;
    created_at: string;
    summary: string;
    channel_name?: string; // '?'는 데이터가 없을 수도 있다는 뜻
    message_count?: number;
  }

export interface ChatMessage {
  id: number;
  created_at: string;
  user_name: string;
  content: string; // 여기가 실제 대화 내용
}

export interface ChatPrediction {
  id: number;
  created_at: string;
  predictions: Record<string, number>; // 예: {"홍길동": 0.85, "김철수": 0.12}
}

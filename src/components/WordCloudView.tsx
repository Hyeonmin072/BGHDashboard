import { TagCloud } from 'react-tagcloud';

interface WordCloudViewProps {
  data: any[];
  textField: string;
}

// 불용어 목록
const STOP_WORDS = ['했습니다', '있는', '하는', '것을', '수', '등', '이', '가', '을', '를', '은', '는', '오늘', '요약', 'ㅋㅋ', 'ㅎㅎ', '진짜', '너무', '아', '네', '그', '근데', '그래서', '아니', '지금'];

export default function WordCloudView({ data, textField }: WordCloudViewProps) {
  const processData = () => {
    const allText = data
      .map(item => item[textField])
      .filter(text => text)
      .join(' ');
    
    const words = allText
      // ✨ [추가된 부분] <...> 패턴(이모지 등)을 먼저 공백으로 치환해서 제거
      .replace(/<[^>]+>/g, '') 
      .replace(/[.,/#!$%^&*;:{}=\-_`~()\[\]]/g, '') // 특수문자 제거
      .split(/\s+/); // 공백 기준으로 단어 쪼개기

    const frequency: Record<string, number> = {};
    words.forEach(word => {
      // 2글자 이상이고 불용어가 아닌 것만 카운트
      if (word.length >= 2 && !STOP_WORDS.includes(word)) {
        frequency[word] = (frequency[word] || 0) + 1;
      }
    });

    return Object.entries(frequency)
      .map(([value, count]) => ({ value, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 50);
  };

  const tags = processData();

  // 최대 카운트 (색상 농도 계산용)
  const maxCount = tags.length > 0 ? tags[0].count : 0;

  // 크기에 따른 커스텀 색상 함수
  const getColor = (count: number, size: number) => {
    if (size > 40) return '#1e40af'; // 가장 큼
    if (size > 30) return '#3b82f6'; 
    if (size > 20) return '#6366f1'; 
    return '#94a3b8'; // 작음
  };

  // 커스텀 렌더러
  const customRenderer = (tag: any, size: number, color: string) => {
    const fontWeight = size > 35 ? '900' : size > 25 ? '700' : '500';
    const textShadow = size > 30 ? '2px 2px 4px rgba(0,0,0,0.1)' : 'none';
    const finalColor = getColor(tag.count, size);

    return (
      <span
        key={tag.value}
        style={{
          fontSize: `${size}px`,
          margin: '4px 8px',
          padding: '4px',
          display: 'inline-block',
          color: finalColor,
          cursor: 'pointer',
          fontWeight: fontWeight,
          textShadow: textShadow,
          fontFamily: '"Pretendard", sans-serif',
        }}
        className="hover:scale-110 hover:rotate-2 hover:text-blue-900 transition-all duration-300 ease-out select-none"
      >
        {tag.value}
        {size > 30 && <span className="text-[10px] ml-1 opacity-40 align-super">({tag.count})</span>}
      </span>
    );
  };

  return (
    <div className="h-[600px] w-full bg-gradient-to-br from-white to-blue-50/30 p-8 rounded-2xl shadow-sm border border-gray-200 flex flex-col">
      <div className="mb-8 text-center">
        <h3 className="text-xl font-bold text-slate-800">☁️ 대화 키워드 분석</h3>
        <p className="text-slate-500 text-sm mt-1">최근 대화에서 가장 많이 언급된 단어들입니다.</p>
      </div>
      
      {tags.length > 0 ? (
        <div className="flex-1 flex items-center justify-center overflow-hidden p-4">
          <TagCloud
            minSize={16}
            maxSize={60}
            tags={tags}
            renderer={customRenderer}
            className="text-center leading-loose"
            shuffle={true}
          />
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center text-gray-400 gap-4">
          <span className="text-4xl">📭</span>
          <p>분석할 데이터가 충분하지 않습니다.</p>
        </div>
      )}
    </div>
  );
}
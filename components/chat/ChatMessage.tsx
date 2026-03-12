interface Props {
  role: 'user' | 'assistant';
  content: string;
}

export default function ChatMessage({ role, content }: Props) {
  const isUser = role === 'user';

  return (
    <div className={`flex gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && (
        <div className="w-7 h-7 rounded-full bg-brand-green flex items-center justify-center shrink-0 mt-0.5">
          <svg viewBox="0 0 24 24" fill="white" className="w-4 h-4">
            <path d="M17 8C8 10 5.9 16.17 3.82 19H5.8c.38-.72 1.03-1.62 1.95-2.4C9.68 14.95 12.68 14 16 14c4 0 7-3 7-7 0-1.5-.5-2.9-1.3-4.1L17 8z"/>
          </svg>
        </div>
      )}
      <div
        className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
          isUser
            ? 'bg-brand-charcoal text-white rounded-tr-sm'
            : 'bg-gray-100 text-gray-800 rounded-tl-sm'
        }`}
      >
        {content}
      </div>
      {isUser && (
        <div className="w-7 h-7 rounded-full bg-gray-300 flex items-center justify-center shrink-0 mt-0.5 text-gray-600 text-xs font-bold">
          U
        </div>
      )}
    </div>
  );
}

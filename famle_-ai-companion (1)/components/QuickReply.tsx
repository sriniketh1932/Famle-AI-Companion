
import React from 'react';

interface QuickReplyProps {
  text: string;
  onSend: (text: string) => void;
}

const QuickReply: React.FC<QuickReplyProps> = ({ text, onSend }) => {
  return (
    <button
      onClick={() => onSend(text)}
      className="px-4 py-2 bg-primary-light dark:bg-primary-dark border border-accent-light dark:border-accent-dark rounded-full text-sm text-text-light dark:text-text-dark hover:bg-accent-light/20 dark:hover:bg-accent-dark/20 transition-colors"
    >
      {text}
    </button>
  );
};

export default QuickReply;

import React from 'react';
import { Message as MessageType, Sender, Mood } from '../types';

interface MessageProps {
  message: MessageType;
}

const Message: React.FC<MessageProps> = ({ message }) => {
  const isUser = message.sender === Sender.User;

  const renderContent = () => {
    if (message.moodSelection) {
      return (
        <div className="flex flex-col">
          <p className="italic text-sm mb-2">How I'm feeling:</p>
          <div className="flex flex-wrap gap-2">
            {message.moodSelection.map(mood => (
              <span key={mood} className="px-2 py-1 rounded-full text-sm bg-primary-light dark:bg-primary-dark border border-accent-light dark:border-accent-dark">
                {mood}
              </span>
            ))}
          </div>
        </div>
      );
    }

    return (
      <>
        {message.image && (
            <img src={message.image} alt="User upload" className="rounded-lg mb-2 max-w-xs max-h-64 object-cover" />
        )}
        {message.text && <p className="whitespace-pre-wrap">{message.text}</p>}
      </>
    );
  }

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div
        className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
          isUser
            ? 'bg-user-bubble-light dark:bg-user-bubble-dark text-white rounded-br-none'
            : 'bg-primary-light dark:bg-primary-dark text-text-light dark:text-text-dark rounded-bl-none'
        }`}
      >
       {renderContent()}
      </div>
    </div>
  );
};

export default Message;
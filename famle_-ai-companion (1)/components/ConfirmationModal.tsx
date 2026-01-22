import React from 'react';

interface ConfirmationModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  cancelText?: string;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ isOpen, title, message, onConfirm, onCancel, confirmText = 'Confirm', cancelText = 'Cancel' }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div className="w-full max-w-sm bg-secondary-light dark:bg-secondary-dark rounded-2xl shadow-2xl p-6">
        <h2 className="text-xl font-bold text-text-light dark:text-text-dark mb-2">{title}</h2>
        <p className="text-text-light/80 dark:text-text-dark/80 mb-6">{message}</p>
        <div className="flex justify-end space-x-3">
          <button onClick={onCancel} className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-text-light dark:text-text-dark font-semibold">
            {cancelText}
          </button>
          <button onClick={onConfirm} className="px-4 py-2 rounded-lg bg-red-600 text-white font-semibold">
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

// Add fade-in animation to CSS if not already present
if (!document.getElementById('fade-in-animation')) {
    const styles = document.createElement('style');
    styles.id = 'fade-in-animation';
    styles.innerHTML = `
      @keyframes fade-in {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      .animate-fade-in {
        animation: fade-in 0.2s ease-out;
      }
    `;
    document.head.appendChild(styles);
}


export default ConfirmationModal;

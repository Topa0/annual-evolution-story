import React from 'react';

interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const TextInput: React.FC<TextInputProps> = ({ label, className = '', ...props }) => (
  <div className="w-full">
    {label && <label className="block text-vintage-paper/80 mb-2 font-serif text-sm">{label}</label>}
    <input 
      className={`w-full bg-black/20 border border-vintage-gold/30 rounded-lg px-4 py-3 text-vintage-paper placeholder-vintage-paper/30 focus:outline-none focus:border-vintage-gold transition-colors font-serif ${className}`}
      {...props}
    />
  </div>
);

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export const TextArea: React.FC<TextAreaProps> = ({ label, className = '', ...props }) => (
  <div className="w-full">
    {label && <label className="block text-vintage-paper/80 mb-2 font-serif text-sm">{label}</label>}
    <textarea 
      className={`w-full bg-black/20 border border-vintage-gold/30 rounded-lg px-4 py-3 text-vintage-paper placeholder-vintage-paper/30 focus:outline-none focus:border-vintage-gold transition-colors font-serif resize-none ${className}`}
      rows={4}
      {...props}
    />
  </div>
);

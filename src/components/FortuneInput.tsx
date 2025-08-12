import React from 'react';

interface FortuneInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const FortuneInput: React.FC<FortuneInputProps> = ({
  value,
  onChange,
  placeholder = "Enter your custom prompt..."
}) => {
  return (
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full h-24 p-3 bg-bg border border-surface rounded-md text-text-primary placeholder-text-secondary resize-none focus:outline-none focus:ring-2 focus:ring-accent/50 focus:border-accent"
      maxLength={200}
    />
  );
};
import { type ClipboardEvent, type KeyboardEvent, useState } from 'react';
import { FiX } from 'react-icons/fi';

import { cn } from '@/lib/cn';

interface TagInputProps {
  label: string;
  placeholder: string;
  tags: string[];
  isTagValid: (tag: string) => boolean;
  onTagsChange: (tags: string[]) => void;
}

const TAG_SEPARATOR_KEYS = [' ', ',', ';', 'Enter'];
const TAG_SEPARATOR_PATTERN = /[\s,;]+/;

const TagInput = ({
  label,
  placeholder,
  tags,
  isTagValid,
  onTagsChange,
}: TagInputProps) => {
  const [pendingText, setPendingText] = useState('');

  const addTags = (text: string) => {
    const newTags = text
      .split(TAG_SEPARATOR_PATTERN)
      .filter(tag => tag && !tags.includes(tag));
    if (newTags.length > 0) onTagsChange([...tags, ...new Set(newTags)]);
    setPendingText('');
  };

  const removeTag = (removedTag: string) =>
    onTagsChange(tags.filter(tag => tag !== removedTag));

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (TAG_SEPARATOR_KEYS.includes(event.key)) {
      event.preventDefault();
      addTags(pendingText);
    } else if (event.key === 'Backspace' && !pendingText && tags.length > 0) {
      removeTag(tags[tags.length - 1]);
    }
  };

  const handlePaste = (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    addTags(pendingText + event.clipboardData.getData('text'));
  };

  return (
    <div className="flex min-h-12 flex-wrap items-center gap-2 rounded-lg border border-white/15 bg-ink/60 p-2 focus-within:border-cyan-300/70">
      {tags.map(tag => (
        <span
          key={tag}
          className={cn(
            'flex max-w-full items-center gap-1.5 rounded-full py-1 pl-3 pr-1.5 text-sm',
            isTagValid(tag)
              ? 'bg-cyan-300/15 text-cyan-100'
              : 'bg-fuchsia-400/20 text-fuchsia-200 line-through decoration-fuchsia-300/60'
          )}
        >
          <span className="truncate">{tag}</span>
          <button
            type="button"
            aria-label={`Quitar ${tag}`}
            onClick={() => removeTag(tag)}
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-current opacity-70 transition hover:bg-white/10 hover:opacity-100"
          >
            <FiX />
          </button>
        </span>
      ))}
      <input
        aria-label={label}
        placeholder={tags.length === 0 ? placeholder : ''}
        value={pendingText}
        onChange={event => setPendingText(event.target.value)}
        onKeyDown={handleKeyDown}
        onPaste={handlePaste}
        onBlur={() => addTags(pendingText)}
        className="min-w-48 flex-1 bg-transparent px-1 py-1.5 text-sm text-white placeholder:text-white/30 focus:outline-none"
      />
    </div>
  );
};

export default TagInput;

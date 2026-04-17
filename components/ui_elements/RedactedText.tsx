import React from 'react';

interface RedactedTextProps {
  text: string;
  isRedacted: boolean;
  className?: string;
}

const RedactedText: React.FC<RedactedTextProps> = ({ text, isRedacted, className }) => {
  if (!isRedacted) {
    // If text contains manual line breaks as "\n", replace with <br /> for HTML rendering
    if (text.includes('\\n')) {
        const parts = text.split(/\\n/g);
        return (
            <span className={className}>
                {parts.map((part, index) => (
                    <React.Fragment key={index}>
                        {part}
                        {index < parts.length - 1 && <br />}
                    </React.Fragment>
                ))}
            </span>
        );
    }
    return <span className={className}>{text}</span>;
  }

  const elements: JSX.Element[] = [];
  const words = text.split(/(\s+)/); // Split by spaces, keeping spaces as separate elements

  let wordCountInSentence = 0;
  words.forEach((segment, index) => {
    if (segment.match(/^\s+$/)) { // If it's a whitespace segment
      elements.push(<span key={`segment-${index}`}>{segment}</span>);
      if (segment.includes('\n') || segment.includes('.')) { // Reset word count on newlines or sentence ends within spaces
          wordCountInSentence = 0;
      }
    } else if (segment.length > 0) { // If it's a word
      // Redact words at specific positions in a 5-word pattern (e.g., 2nd and 3rd word)
      // This is a simple pattern; more complex NLP could target specific word types.
      const patternIndex = wordCountInSentence % 5;
      if (patternIndex === 1 || patternIndex === 2) { // Redact words at these positions in the cycle
        elements.push(<span key={`segment-${index}`} className="redaction-block">{segment}</span>);
      } else {
        elements.push(<span key={`segment-${index}`}>{segment}</span>);
      }
      wordCountInSentence++;
      if (segment.endsWith('.') || segment.endsWith('?') || segment.endsWith('!')) { // Reset word count on sentence end
          wordCountInSentence = 0;
      }
    }
  });

  return <span className={className}>{elements}</span>;
};

export default RedactedText;

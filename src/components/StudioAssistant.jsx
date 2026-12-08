import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import './StudioAssistant.css';

const QUICK_PROMPTS = [
  'What website packages do you offer?',
  'How does your quote & deposit process work?',
  'Can you build an AI chatbot for my business?',
];

export default function StudioAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content:
        "Hi! I'm the MADIX Studio AI Assistant. Ask me about our website packages (from R3,500), custom web apps, turnaround times, or AI automation.",
    },
  ]);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  async function sendMessage(textToSend) {
    const trimmed = String(textToSend || input).trim();
    if (!trimmed || loading) return;

    const updatedMessages = [...messages, { role: 'user', content: trimmed }];
    setMessages(updatedMessages);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to get response');
      }

      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            "I couldn't process that right now—try rephrasing your question, or request a tailored quote on our Get a Quote page (/get-quote) or via madixstudio@gmail.com.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    sendMessage(input);
  }

  return (
    <div className="studio-ai-wrapper">
      {isOpen && (
        <div className="studio-ai-window" role="dialog" aria-label="MADIX Studio AI Assistant">
          <div className="studio-ai-header">
            <div>
              <span className="studio-ai-badge">LIVE AI DEMO</span>
              <h4>MADIX Studio Assistant</h4>
            </div>
            <button
              type="button"
              className="studio-ai-close"
              onClick={() => setIsOpen(false)}
              aria-label="Close assistant"
            >
              ✕
            </button>
          </div>

          <div className="studio-ai-messages">
            {messages.map((msg, idx) => (
              <div key={idx} className={`studio-ai-bubble ${msg.role}`}>
                {msg.content}
              </div>
            ))}
            {loading && (
              <div className="studio-ai-bubble assistant typing">Thinking...</div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {messages.length === 1 && (
            <div className="studio-ai-prompts">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  className="studio-ai-chip"
                  onClick={() => sendMessage(prompt)}
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          <div className="studio-ai-cta-bar">
            <span>Ready to scope your build?</span>
            <Link to="/get-quote" onClick={() => setIsOpen(false)}>
              Get a Quote →
            </Link>
          </div>

          <form onSubmit={handleSubmit} className="studio-ai-input-row">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about pricing, timelines, AI..."
              disabled={loading}
            />
            <button type="submit" disabled={loading || !input.trim()}>
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        className="studio-ai-launcher"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <span className="studio-ai-dot" />
        {isOpen ? 'Close AI' : 'Ask MADIX AI'}
      </button>
    </div>
  );
}
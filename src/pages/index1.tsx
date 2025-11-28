import { useState, KeyboardEvent, ChangeEvent } from 'react';
import { useNavigate } from 'react-router-dom';

type Message = {
  sender: 'user' | 'bot';
  text: string;
};

export default function Home() {
  const [input, setInput] = useState<string>('');
  const [chat, setChat] = useState<Message[]>([]);
  const navigate = useNavigate();

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage: Message = { sender: 'user', text: input };
    setChat((prev) => [...prev, userMessage]);
    setInput('');

    try {
      const res = await fetch('http://localhost:3001/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input }),
      });

      const data = await res.json();

      if (res.ok) {
        const botMessage: Message = { sender: 'bot', text: data.response };
        setChat((prev) => [...prev, botMessage]);
      } else {
        const errorMessage: Message = { sender: 'bot', text: 'Error: ' + data.error };
        setChat((prev) => [...prev, errorMessage]);
      }
    } catch (error) {
      const errorMessage: Message = { sender: 'bot', text: 'Network error' };
      setChat((prev) => [...prev, errorMessage]);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: '2rem auto', fontFamily: 'Arial, sans-serif' }}>
      <h1>Moodsense AI Chatbot</h1>
      <div
        style={{
          border: '1px solid #ccc',
          padding: '1rem',
          height: '400px',
          overflowY: 'auto',
          marginBottom: '1rem',
          borderRadius: '8px',
          backgroundColor: '#f9f9f9',
        }}
      >
        {chat.map((msg, idx) => (
          <div
            key={idx}
            style={{
              textAlign: msg.sender === 'user' ? 'right' : 'left',
              margin: '0.5rem 0',
            }}
          >
            <span
              style={{
                display: 'inline-block',
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                backgroundColor: msg.sender === 'user' ? '#0070f3' : '#eaeaea',
                color: msg.sender === 'user' ? 'white' : 'black',
                maxWidth: '80%',
                wordWrap: 'break-word',
              }}
            >
              {msg.text}
            </span>
          </div>
        ))}
      </div>
      <input
        type="text"
        value={input}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Type your message..."
        style={{
          width: '100%',
          padding: '0.75rem',
          fontSize: '1rem',
          borderRadius: '8px',
          border: '1px solid #ccc',
          boxSizing: 'border-box',
        }}
      />
      <button
        onClick={sendMessage}
        style={{
          marginTop: '0.5rem',
          padding: '0.75rem 1.5rem',
          fontSize: '1rem',
          borderRadius: '8px',
          border: 'none',
          backgroundColor: '#0070f3',
          color: 'white',
          cursor: 'pointer',
        }}
      >
        Send
      </button>
      <button
        onClick={() => navigate('/')}
        style={{
          marginTop: '0.5rem',
          marginLeft: '0.5rem',
          padding: '0.75rem 1.5rem',
          fontSize: '1rem',
          borderRadius: '8px',
          border: '1px solid #ccc',
          backgroundColor: 'transparent',
          color: '#0070f3',
          cursor: 'pointer',
        }}
      >
        Back to Home
      </button>
    </div>
  );
}

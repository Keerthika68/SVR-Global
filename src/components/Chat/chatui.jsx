

'use client';
 
import React, { useState, useEffect, useRef } from 'react';
import dynamic from 'next/dynamic';
import { IoChatbubbleSharp } from "react-icons/io5";
import { RxCross2 } from "react-icons/rx";
import { FaSmile } from "react-icons/fa";
import { ImAttachment } from "react-icons/im";
import { IoSend } from "react-icons/io5";
 
const EmojiPicker = dynamic(() => import('emoji-picker-react'), { ssr: false });
 
const botQuestions = [
  "Hi! What's your name?",
  "How are you feeling today?",
  "What's your favorite programming language?",
  "Do you like cats or dogs?",
  "Thank you for chatting! Have a nice day.",
];
 
export default function ChatWrapper() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [file, setFile] = useState(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const messagesEndRef = useRef(null);
 
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);
 
  useEffect(() => {
    if (isOpen) {
      setMessages([
        {
          id: 'bot-0',
          type: 'bot',
          text: botQuestions[0],
          timestamp: new Date().toISOString(),
        },
      ]);
      setInput('');
      setFile(null);
      setCurrentQuestionIndex(0);
    }
  }, [isOpen]);
 
  const sendAnswer = () => {
    if (!input.trim() && !file) return;
 
    const userMsg = {
      id: `user-${Date.now()}`,
      type: 'user',
      text: input.trim(),
      file: file ? URL.createObjectURL(file) : null,
      fileName: file?.name || null,
      fileType: file?.type || null,
      timestamp: new Date().toISOString(),
    };
 
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setFile(null);
    setShowEmojiPicker(false);
 
    if (currentQuestionIndex + 1 < botQuestions.length) {
      const nextIndex = currentQuestionIndex + 1;
      setCurrentQuestionIndex(nextIndex);
 
      setTimeout(() => {
        const botMsg = {
          id: `bot-${Date.now()}`,
          type: 'bot',
          text: botQuestions[nextIndex],
          timestamp: new Date().toISOString(),
        };
        setMessages((prev) => [...prev, botMsg]);
      }, 1000);
    }
  };
 
  const onEmojiClick = (emojiObject) => {
    setInput((prev) => prev + emojiObject.emoji);
  };
 
  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (selected) setFile(selected);
  };
 
  return (
    <div className="fixed bottom-4 right-6 z-50">
    
      {/* Toggle Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-greeny text-black rounded-full p-4 shadow-lg hover:bg-black text-white cursor-pointer transition"
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        {isOpen ? <RxCross2 /> : <IoChatbubbleSharp className="text-3xl" />}
      </button>
 
      {/* Chat UI */}
      {isOpen && (
        // <div className="mt-3 w-[360px] h-[600px] bg-white rounded-lg shadow-xl border border-gray-200 flex flex-col">
          <div
    className="
      mt-3 
      w-[90vw] max-w-[360px] 
      h-[80vh] max-h-[600px] 
      bg-white rounded-lg shadow-xl border border-gray-200 flex flex-col
      px-2 sm:px-0
    "
  >
      
          {/* Header */}
          <header className="bg-greeny text-black p-4 text-center font-semibold select-none rounded-t-lg">
            Chat UI - Bot Asks Questions
          </header>
 
          {/* Messages */}
          <main className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50" aria-live="polite">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] p-3 rounded-lg break-words relative ${
                  msg.type === 'user'
                    ? 'bg-greeny text-black rounded-br-none'
                    : 'bg-gray-300 text-gray-800 rounded-bl-none'
                }`}>
                  {msg.text && <p>{msg.text}</p>}
                  {msg.file && (
                    <div className="mt-2">
                      {msg.fileType?.startsWith('image/') ? (
                        <img src={msg.file} alt="uploaded" className="max-w-full rounded" />
                      ) : msg.fileType?.startsWith('video/') ? (
                        <video src={msg.file} controls className="w-full rounded" />
                      ) : (
                        <a href={msg.file} target="_blank" rel="noopener noreferrer" className="underline text-xs text-white">
                          📎 {msg.fileName}
                        </a>
                      )}
                    </div>
                  )}
                  <time className="block text-xs mt-1 opacity-60 select-none" dateTime={msg.timestamp}>
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </time>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </main>
 
          {/* Footer Input */}
          <footer className="bg-white p-3 flex items-center gap-2 border-t border-gray-300 relative rounded-b-lg">
            <button
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className="p-2 hover:bg-gray-200 rounded"
              aria-label="Toggle emoji picker"
            >
              <FaSmile />
            </button>
 
            {showEmojiPicker && (
              <div className="absolute bottom-16 left-4 z-50 emoji-picker-wrapper shadow-lg rounded-lg overflow-hidden">
                <EmojiPicker onEmojiClick={onEmojiClick} />
              </div>
            )}
 
            <label className="cursor-pointer p-2 hover:bg-gray-200 rounded" title="Attach file">
              <ImAttachment />

              <input
                type="file"
                onChange={handleFileChange}
                className="hidden"
                accept="image/*,video/*,.pdf,.doc,.docx,.txt"
              />
            </label>
 
            {file && (
              <span className="text-xs truncate max-w-[100px]" title={file.name}>
                {file.name}
              </span>
            )}
 
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  sendAnswer();
                }
              }}
              placeholder="Type your answer..."
              className="flex-1 border border-gray-300 rounded px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-greeny"
              rows={1}
              aria-label="Answer input"
            />
 
            <button
              onClick={sendAnswer}
              disabled={!input.trim() && !file}
              className="p-2 rounded bg-greeny text-white hover:bg-greeny disabled:bg-greeny disabled:cursor-not-allowed"
              aria-label="Send message"
            >
              <IoSend />

            </button>
          </footer>
        </div>
      )}
    </div>
  );
}
 
 
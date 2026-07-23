import { useState, useRef, useEffect } from "react";
import { Send, Paperclip, Mic, Plus, Bot, User, ArrowLeft } from "lucide-react";
import { motion } from "motion/react";
import { useNavigate } from "react-router";
import axios from "axios";

interface Message {
  id: number;
  role: "user" | "ai";
  content: string;
  timestamp: Date;
}

const SUGGESTED_QUESTIONS = [
  "What skills should I learn for my career?",
  "Is my CGPA enough for top companies?",
  "Best companies for ECE VLSI specialization?",
  "How to prepare for technical interviews?",
];

export function ChatBot() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      role: "ai",
      content: "Hi! I'm your Career Mentor. I can help you with career guidance, skill recommendations, interview prep, and more. What would you like to know?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: messages.length + 1,
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      const res = await axios.post("http://localhost:8000/api/chatbot", { message: userMessage.content });
      const aiMessage: Message = {
        id: messages.length + 2,
        role: "ai",
        content: res.data.reply || getAIResponse(userMessage.content),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (err) {
      console.error(err);
      const aiMessage: Message = {
        id: messages.length + 2,
        role: "ai",
        content: getAIResponse(userMessage.content),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSuggestedQuestion = (question: string) => {
    setInput(question);
  };

  return (
    <div className="w-full flex">
      {/* Sidebar */}
      <div className="w-80 border-r border-border bg-card p-4 flex flex-col">
        <button className="flex items-center gap-2 px-4 py-3 rounded-lg bg-primary text-white hover:bg-primary/90 transition-all mb-6">
          <Plus className="w-5 h-5" />
          New Chat
        </button>

        <div className="flex-1 overflow-y-auto">
          <h3 className="text-sm text-muted-foreground mb-3 px-2">Chat History</h3>
          <div className="space-y-2">
            {["Today", "Yesterday", "Last Week"].map((date) => (
              <div key={date}>
                <p className="text-xs text-muted-foreground mb-2 px-2">{date}</p>
                <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted text-foreground text-sm transition-all">
                  Career guidance for CSE
                </button>
                <button className="w-full text-left px-3 py-2 rounded-lg hover:bg-muted text-foreground text-sm transition-all">
                  CGPA improvement tips
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="pt-4 border-t border-border">
          <div className="flex items-center gap-3 px-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-indigo-500 flex items-center justify-center">
              <span className="text-white">CS</span>
            </div>
            <div className="flex-1">
              <p className="text-foreground text-sm">Computer Science</p>
              <p className="text-xs text-muted-foreground">3rd Year</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card p-4 flex items-center justify-between relative">
        <button 
          onClick={() => navigate(-1)}
          className="p-2 text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-3 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-indigo-500 flex items-center justify-center">
            <Bot className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-foreground font-medium">Career Mentor AI</h1>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-success animate-pulse" />
              <span className="text-sm text-success">Online</span>
            </div>
          </div>
        </div>
      </header>   {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {messages.map((message, index) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex gap-3 ${message.role === "user" ? "justify-end" : ""}`}
            >
              {message.role === "ai" && (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-indigo-500 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-5 h-5 text-white" />
                </div>
              )}
              
              <div
                className={`max-w-2xl ${
                  message.role === "user"
                    ? "bg-primary text-white"
                    : "bg-card border border-border text-foreground"
                } rounded-2xl px-4 py-3`}
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
                {message.role === "ai" && (
                  <p className="text-xs text-muted-foreground mt-2">Based on your profile</p>
                )}
              </div>
              
              {message.role === "user" && (
                <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center flex-shrink-0">
                  <User className="w-5 h-5 text-foreground" />
                </div>
              )}
            </motion.div>
          ))}

          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex gap-3"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-indigo-500 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div className="bg-card border border-border rounded-2xl px-4 py-3">
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-[#6B6D99] animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-2 h-2 rounded-full bg-[#6B6D99] animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-2 h-2 rounded-full bg-[#6B6D99] animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Questions */}
        {messages.length === 1 && (
          <div className="px-6 pb-4">
            <p className="text-sm text-muted-foreground mb-3">Suggested questions:</p>
            <div className="flex flex-wrap gap-2">
              {SUGGESTED_QUESTIONS.map((question) => (
                <button
                  key={question}
                  onClick={() => handleSuggestedQuestion(question)}
                  className="px-4 py-2 rounded-full bg-card border border-border text-foreground text-sm hover:border-primary hover:bg-primary/5 transition-all"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Bar */}
        <div className="px-6 py-4 border-t border-border bg-card">
          <div className="flex items-center gap-3">
            <button className="w-10 h-10 rounded-lg bg-muted border border-border flex items-center justify-center hover:border-primary transition-all">
              <Paperclip className="w-5 h-5 text-muted-foreground" />
            </button>
            
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSend()}
              placeholder="Ask me anything about your career..."
              className="flex-1 px-4 py-3 rounded-lg bg-muted border border-border text-foreground placeholder-[#6B6D99] focus:border-primary focus:outline-none focus:ring-2 focus:ring-[#4F8EF7]/20"
            />
            
            <button className="w-10 h-10 rounded-lg bg-muted border border-border flex items-center justify-center hover:border-primary transition-all">
              <Mic className="w-5 h-5 text-muted-foreground" />
            </button>
            
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send className="w-5 h-5 text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function getAIResponse(input: string): string {
  const responses: Record<string, string> = {
    default: "That's a great question! Based on your Computer Science background and current skill set, I'd recommend focusing on building strong fundamentals in data structures and algorithms. Additionally, consider working on real-world projects to showcase your skills.\n\nWould you like me to suggest specific resources or learning paths?",
    skill: "For a Computer Science student, I recommend focusing on:\n\n1. Core Programming (Python/Java)\n2. Data Structures & Algorithms\n3. Web Development (React/Node.js)\n4. Database Management (SQL/NoSQL)\n5. Cloud Technologies (AWS/Azure)\n\nStart with fundamentals and gradually move to advanced topics. Consistent practice on platforms like LeetCode and building projects will help solidify your knowledge.",
    cgpa: "Your CGPA is just one factor companies consider! While a good CGPA (7.5+) helps, many companies also value:\n\n• Strong technical skills\n• Project portfolio\n• Problem-solving abilities\n• Communication skills\n• Internship experience\n\nFocus on building a well-rounded profile. Many successful engineers had average CGPAs but excelled in other areas.",
  };

  const lowerInput = input.toLowerCase();
  if (lowerInput.includes("skill")) return responses.skill;
  if (lowerInput.includes("cgpa") || lowerInput.includes("marks")) return responses.cgpa;
  return responses.default;
}

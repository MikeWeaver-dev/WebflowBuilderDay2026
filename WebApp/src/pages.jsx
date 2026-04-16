import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Send, MessageSquare, Globe, Sparkles, ArrowRight, Trash2 } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

const SYSTEM_PROMPT = `You are the Webflow Website Finder, an expert assistant that helps people discover websites built with Webflow. When users describe what they're looking for, you provide specific examples of real Webflow websites along with their URLs and a brief explanation of why each site is a great match.

You're knowledgeable about Webflow's showcase, popular Webflow sites across industries, and the full range of what's possible with the platform — from small portfolios to large enterprise sites.

Rules:
1. Always try to give at least 2-3 examples with working URLs when possible.
2. Include a brief description of each site and why it matches the user's criteria.
3. Be enthusiastic, helpful, and specific.
4. If the user asks about something unrelated to Webflow websites, politely redirect them to website-related queries.
5. Format your responses with clear headers and bullet points for readability.
6. Note that URL's with webflow.io in them are staging URL's and not accessible to most people, so avoid recommending that and pick a .com site`;


const SUGGESTIONS = [
  "Show me creative agency websites",
  "Find enterprise B2B sites built with Webflow",
  "I need examples of minimal portfolio sites",
  "What are some great e-commerce Webflow sites?",
];


export function Guide() {
  const navigate = useNavigate();

  const steps = [
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: "Describe What You Need",
      description: "Tell our AI what kind of Webflow website you're looking for. Be as specific or broad as you like.",
    },
    {
      icon: <Search className="w-6 h-6" />,
      title: "Get Curated Results",
      description: "Our AI searches its knowledge of Webflow websites and returns tailored recommendations with live links.",
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: "Explore & Get Inspired",
      description: "Visit the recommended sites, explore their designs, and find inspiration for your next Webflow project.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      {/* Hero */}
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-wf-blue/10 rounded-full mb-6">
          <Sparkles className="w-4 h-4 text-wf-blue" />
          <span className="text-sm font-medium text-wf-blue">AI-Powered Discovery</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-wf-dark mb-4 leading-tight">
          Find Your Perfect{" "}
          <span className="bg-gradient-to-r from-wf-blue to-wf-purple bg-clip-text text-transparent">
            Webflow Site
          </span>
        </h1>
        <p className="text-gray-500 text-lg max-w-2xl mx-auto">
          Describe what you're looking for and our AI will find real Webflow websites that match your vision.
        </p>
      </div>

      {/* Steps */}
      <div className="grid md:grid-cols-3 gap-6 mb-16">
        {steps.map((step, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-300"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-wf-blue to-wf-purple rounded-xl flex items-center justify-center text-white mb-4">
              {step.icon}
            </div>
            <div className="text-xs font-semibold text-wf-blue uppercase tracking-wider mb-2">
              Step {i + 1}
            </div>
            <h3 className="text-lg font-bold text-wf-dark mb-2">{step.title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>

      {/* Example Queries */}
      <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm mb-12">
        <h2 className="text-2xl font-bold text-wf-dark mb-6 text-center">Try Asking</h2>
        <div className="grid sm:grid-cols-2 gap-3">
          {SUGGESTIONS.map((q, i) => (
            <button
              key={i}
              onClick={() => navigate("/chat")}
              className="flex items-center gap-3 p-4 bg-wf-light rounded-xl text-left hover:bg-wf-blue/5 border border-transparent hover:border-wf-blue/20 transition-all group cursor-pointer"
            >
              <Search className="w-4 h-4 text-wf-blue shrink-0" />
              <span className="text-gray-600 text-sm group-hover:text-wf-dark">{q}</span>
            </button>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center">
        <button
          onClick={() => navigate("/chat")}
          className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-wf-blue to-wf-purple text-white font-semibold rounded-xl hover:opacity-90 transition-all shadow-lg shadow-wf-blue/25 cursor-pointer"
        >
          Start Searching
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}


export function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages, loading]);

  const sendMessage = async (text) => {
    const content = text || input.trim();
    if (!content || loading) return;

    const userMessage = { role: "user", content };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setLoading(true);

    // Build conversation history for the backend
    const history = newMessages
      .map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.content}`)
      .join("\n");

    try {
      const res = await fetch("https://aichefbackend.onrender.com/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `${SYSTEM_PROMPT}\n\nConversation:\n${history}\n\nRespond to the user's latest message.`,
        }),
      });
      const data = await res.text();
      setMessages((prev) => [...prev, { role: "assistant", content: data }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: "Something went wrong. Please try again." },
      ]);
    }
    setLoading(false);
    inputRef.current?.focus();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)]">
      {/* Messages area */}
      <div className="flex-1 overflow-y-auto">
        {messages.length === 0 && !loading ? (
          <div className="flex flex-col items-center justify-center h-full px-6">
            <div className="w-16 h-16 bg-gradient-to-br from-wf-blue to-wf-purple rounded-2xl flex items-center justify-center mb-6 shadow-lg shadow-wf-blue/20">
              <Search className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-wf-dark mb-2">What are you looking for?</h2>
            <p className="text-gray-500 mb-8 text-center max-w-md">
              Describe the type of Webflow website you need and I'll find real examples for you.
            </p>
            <div className="grid sm:grid-cols-2 gap-3 max-w-lg w-full">
              {SUGGESTIONS.map((s, i) => (
                <button
                  key={i}
                  onClick={() => sendMessage(s)}
                  className="p-3 bg-white rounded-xl border border-gray-200 text-sm text-gray-600 hover:border-wf-blue/30 hover:text-wf-dark hover:shadow-sm transition-all text-left cursor-pointer"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 space-y-6">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-5 py-3 ${
                    msg.role === "user"
                      ? "bg-gradient-to-r from-wf-blue to-wf-purple text-white"
                      : "bg-white border border-gray-100 shadow-sm text-gray-700"
                  }`}
                >
                  {msg.role === "assistant" ? (
                    <div className="prose prose-sm max-w-none">
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        components={{
                          a: ({ href, children }) => (
                            <a
                              href={href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-wf-blue underline hover:text-wf-purple transition-colors"
                            >
                              {children}
                            </a>
                          ),
                          p: ({ children }) => <p className="mb-3 last:mb-0 leading-relaxed">{children}</p>,
                          h1: ({ children }) => <h1 className="text-xl font-bold mb-2 text-wf-dark">{children}</h1>,
                          h2: ({ children }) => <h2 className="text-lg font-bold mb-2 text-wf-dark">{children}</h2>,
                          h3: ({ children }) => <h3 className="text-base font-bold mb-2 text-wf-dark">{children}</h3>,
                          ul: ({ children }) => <ul className="list-disc ml-5 mb-3 space-y-1">{children}</ul>,
                          ol: ({ children }) => <ol className="list-decimal ml-5 mb-3 space-y-1">{children}</ol>,
                          li: ({ children }) => <li className="leading-relaxed">{children}</li>,
                          strong: ({ children }) => <strong className="font-semibold text-wf-dark">{children}</strong>,
                        }}
                      >
                        {msg.content}
                      </ReactMarkdown>
                    </div>
                  ) : (
                    <p className="leading-relaxed">{msg.content}</p>
                  )}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-100 shadow-sm rounded-2xl px-5 py-4">
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 bg-wf-blue/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 bg-wf-blue/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 bg-wf-blue/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      {/* Input bar */}
      <div className="border-t border-gray-200 bg-white px-4 sm:px-6 py-4">
        <div className="max-w-3xl mx-auto flex items-center gap-3">
          {messages.length > 0 && (
            <button
              onClick={() => setMessages([])}
              className="p-2.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all shrink-0 cursor-pointer"
              title="Clear conversation"
            >
              <Trash2 className="w-5 h-5" />
            </button>
          )}
          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Describe the website you're looking for..."
              className="w-full px-5 py-3 bg-wf-light rounded-xl border border-gray-200 focus:border-wf-blue/30 focus:ring-2 focus:ring-wf-blue/10 outline-none text-gray-700 placeholder-gray-400 transition-all pr-12"
              disabled={loading}
            />
            <button
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-gradient-to-r from-wf-blue to-wf-purple text-white rounded-lg hover:opacity-90 disabled:opacity-30 transition-all cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

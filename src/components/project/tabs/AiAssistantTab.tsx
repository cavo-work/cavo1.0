import { useState, useRef, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { MessageSquare, Bot, User, Loader2 } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  message: string;
}

const initialConversation: Message[] = [
  { role: "user", message: "What are the most impactful SEO improvements I can make for Bloom & Co right now?" },
  { role: "assistant", message: "Based on the latest audit and GSC data, here are the top 3 priorities:\n\n**1. Fix broken internal links (Critical)**\nYou have 3 broken links on /services and /blog returning 404 errors. These hurt crawlability and user experience.\n\n**2. Add meta descriptions to 5 pages**\nPages without meta descriptions have 23% lower CTR on average. Your /about, /contact, and 3 blog pages are missing them.\n\n**3. Compress hero image**\nYour homepage hero is 3.2MB, causing a 2.4s LCP score. Converting to WebP could drop this to ~200KB." },
  { role: "user", message: "Can you draft meta descriptions for the missing pages?" },
  { role: "assistant", message: "Here are optimised meta descriptions for each page:\n\n**About page:**\n\"Bloom & Co is Dublin's trusted florist since 2015. Hand-crafted bouquets for weddings, events & everyday moments. Visit our Ranelagh studio.\"\n\n**Contact page:**\n\"Get in touch with Bloom & Co. Order flowers online, call us at 01-XXX-XXXX or visit our studio in Ranelagh, Dublin 6. Same-day delivery available.\"\n\n**Blog — Seasonal Flowers:**\n\"Discover the best seasonal flowers for every occasion. Expert tips from Dublin's Bloom & Co on choosing blooms that last.\"\n\nEach is under 155 characters with primary keywords front-loaded." },
];

const suggestions = [
  "What keywords should I target next month?",
  "Summarise this month's performance",
  "Help me write alt text for product images",
  "Draft a monthly report narrative",
];

const mockResponses: Record<string, string> = {
  "What keywords should I target next month?": "Based on your current rankings and search trends, here are the top keywords to focus on next month:\n\n**1. \"Dublin florist delivery\" (Vol: 1,200)**\nYou're currently ranking #8. With some content optimisation you could reach top 5.\n\n**2. \"wedding flowers Ireland\" (Vol: 880)**\nHigh commercial intent. Your /weddings page needs more content.\n\n**3. \"seasonal bouquet subscription\" (Vol: 340)**\nLow competition, good conversion potential. Consider a dedicated landing page.",
  "Summarise this month's performance": "Here's your February 2026 performance summary:\n\n📈 **Organic Traffic:** 2,847 sessions (+12% vs Jan)\n🔍 **Impressions:** 34,200 (+8%)\n🖱️ **Avg CTR:** 4.2% (+0.3pp)\n📊 **Avg Position:** 18.4 (improved by 2.1)\n\n**Top performers:**\n- /blog/seasonal-flowers → +45% clicks\n- /services → moved from #12 to #7\n\n**Needs attention:**\n- /about page lost 3 positions\n- Mobile Core Web Vitals still in amber",
  "Help me write alt text for product images": "Here are SEO-optimised alt texts for your main product images:\n\n**Hero bouquet:**\n\"Hand-tied seasonal flower bouquet with pink roses and eucalyptus by Bloom & Co Dublin\"\n\n**Wedding arrangement:**\n\"Elegant white and green wedding table centrepiece by Dublin florist Bloom & Co\"\n\n**Gift box:**\n\"Luxury flower gift box with mixed pastel blooms - same day delivery Dublin\"\n\nTips: Keep alt text under 125 characters, include your brand name, and describe what's visually in the image.",
  "Draft a monthly report narrative": "Here's a draft narrative for your February report:\n\n---\n\n**February was a strong month for Bloom & Co's organic performance.** Traffic grew 12% month-over-month, driven primarily by improved rankings on key service pages.\n\nThe blog strategy is paying off — the seasonal flowers article saw a 45% increase in clicks. We recommend publishing 2 more articles targeting \"wedding flowers\" and \"flower subscription\" keywords.\n\n**Key wins:** 3 pages moved into the top 10. **Next steps:** Fix the 3 remaining broken links and optimise the About page which lost ground this month.\n\n---\n\nWant me to adjust the tone or add specific metrics?",
};

export function AiAssistantTab() {
  const [messages, setMessages] = useState<Message[]>(initialConversation);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) return;

    setMessages((prev) => [...prev, { role: "user", message: trimmed }]);
    setInputValue("");
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const response = mockResponses[trimmed] ||
        `That's a great question! I've analysed the project data and here are my thoughts on "${trimmed}":\n\nBased on the current SEO performance metrics, I'd recommend focusing on technical improvements first, then content optimisation. Would you like me to break this down further?`;
      setMessages((prev) => [...prev, { role: "assistant", message: response }]);
      setIsLoading(false);
    }, 1200);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(inputValue);
    }
  };

  return (
    <div className="max-w-[800px] mx-auto space-y-5">
      <Card className="shadow-sm border-[#f4f4f4] overflow-hidden flex flex-col" style={{ maxHeight: "calc(100vh - 200px)" }}>
        <div className="p-4 border-b border-[#f4f4f4] flex items-center gap-2 shrink-0">
          <MessageSquare className="h-4 w-4 text-coral" />
          <h3 className="text-[13px] font-semibold text-zinc-500">AI Assistant</h3>
          <span className="text-[11px] text-zinc-400 ml-auto">Project context loaded</span>
        </div>

        <div className="divide-y divide-[#f4f4f4] overflow-y-auto flex-1">
          {messages.map((msg, i) => (
            <div key={i} className={`p-5 ${msg.role === "assistant" ? "bg-zinc-50/50" : ""}`}>
              <div className="flex gap-3">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${msg.role === "assistant" ? "bg-coral/10" : "bg-zinc-100"}`}>
                  {msg.role === "assistant" ? (
                    <Bot className="h-3.5 w-3.5 text-coral" />
                  ) : (
                    <User className="h-3.5 w-3.5 text-zinc-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-medium text-zinc-400 mb-1.5">{msg.role === "assistant" ? "Cavo AI" : "You"}</div>
                  <div className="text-[13px] text-zinc-500 leading-relaxed whitespace-pre-line">{msg.message}</div>
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="p-5 bg-zinc-50/50">
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 bg-coral/10">
                  <Bot className="h-3.5 w-3.5 text-coral" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-[11px] font-medium text-zinc-400 mb-1.5">Cavo AI</div>
                  <div className="flex items-center gap-2 text-[13px] text-zinc-400">
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    Thinking...
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input area */}
        <div className="p-4 border-t border-[#f4f4f4] shrink-0">
          <div className="flex items-center gap-2 mb-3">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about this project..."
              disabled={isLoading}
              className="flex-1 h-10 border border-[#f4f4f4] rounded-lg px-3 text-[13px] text-zinc-700 placeholder:text-zinc-400 outline-none focus:border-coral/40 bg-white disabled:opacity-50"
            />
            <button
              onClick={() => sendMessage(inputValue)}
              disabled={!inputValue.trim() || isLoading}
              className="h-10 px-4 bg-coral text-white text-[13px] font-medium rounded-lg hover:bg-coral-light transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Send
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {suggestions.map((s, i) => (
              <button
                key={i}
                onClick={() => sendMessage(s)}
                disabled={isLoading}
                className="text-[11.5px] text-zinc-400 border border-[#f4f4f4] rounded-full px-3 py-1.5 hover:border-coral hover:text-coral transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </Card>
    </div>
  );
}

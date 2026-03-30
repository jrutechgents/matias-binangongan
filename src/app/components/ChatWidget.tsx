import { useState } from "react";
import { MessageCircle, X, Send, Minimize2, Flame, Cross } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { COLORS, FONTS, ICON } from "./shared";

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: "agent",
      text: "Magandang araw! 🙏 Ako si San Matias, ang iyong gabay sa panalangin. Paano ko matutulungan kang makilala ang Diyos ngayong araw?",
      time: "Ngayon",
    },
  ]);
  const [inputValue, setInputValue] = useState("");

  const quickReplies = [
    { text: "Paano magdasal?", icon: "🙏" },
    { text: "Kwento ni San Matias", icon: "📖" },
    { text: "Skedyul ng Nobena", icon: "📅" },
    { text: "Sa fiyesta", icon: "✨" },
  ];

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMessage = {
      id: Date.now(),
      sender: "user" as const,
      text: text.trim(),
      time: "Ngayon",
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    // Simulate agent response
    setTimeout(() => {
      const responses = [
        "Salamat sa iyong tanong! Ang pagdarasal ay puso ng ating pananampalataya. Maaari mong subukan ang 9-araw na nobena kay San Matias.",
        "Si San Matias ay ang ika-12 apostol na pinili upang palitan si Judas Iscariot. Siya ay isang halimbawa ng katapatan at pag-asa sa Diyos.",
        "Ang Nobena ay nagsisimula noong Mayo 5 at nagtatapos noong Mayo 14, araw ng kapistahan ni San Matias.",
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          sender: "agent",
          text: randomResponse,
          time: "Ngayon",
        },
      ]);
    }, 1000);
  };

  const handleQuickReply = (reply: string) => {
    handleSendMessage(reply);
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <motion.button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-8 right-8 z-40 flex items-center justify-center w-16 h-16 rounded-2xl shadow-xl cursor-pointer group"
          style={{ backgroundColor: COLORS.gold }}
          whileHover={{ scale: 1.1, y: -2 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{
            duration: 0.4,
            delay: 0.5,
            type: "spring",
            stiffness: 200,
          }}
        >
          {/* Glow effect */}
          <div className="absolute inset-0 bg-[#C9A84C] blur-xl opacity-50 group-hover:opacity-75 transition-opacity" />

          {/* Pulse animation ring */}
          <motion.div
            className="absolute inset-0 rounded-2xl border-2"
            style={{ borderColor: COLORS.gold }}
            animate={{
              scale: [1, 1.3, 1.3],
              opacity: [0.5, 0, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeOut",
            }}
          />

          <MessageCircle className="w-7 h-7 text-white relative z-10 group-hover:scale-110 transition-transform" />
        </motion.button>
      )}

      {/* Chat Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.3 }}
            className="fixed bottom-8 right-8 z-50 w-[calc(100%-2rem)] sm:w-96 h-[500px] max-h-[70vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col"
            style={{ backgroundColor: "white", border: `1px solid ${COLORS.gold}20` }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3" style={{ backgroundColor: COLORS.gold }}>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/20">
                  <Cross className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white" style={{ fontFamily: FONTS.serif }}>
                    Gabay sa Panalangin
                  </h3>
                  <p className="text-xs text-white/80" style={{ fontFamily: FONTS.sans }}>
                    Online • Sagot kaagad
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setIsMinimized(!isMinimized)}
                  className="p-2 rounded-lg hover:bg-white/20 transition-colors"
                >
                  <Minimize2 className="w-4 h-4 text-white" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg hover:bg-white/20 transition-colors"
                >
                  <X className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>

            {/* Messages Area */}
            {!isMinimized && (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-4" style={{ backgroundColor: "#FAFAF8" }}>
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                    >
                      {message.sender === "agent" && (
                        <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mr-2" style={{ backgroundColor: `${COLORS.gold}20` }}>
                          <Cross className={ICON.sm} style={{ color: COLORS.gold }} />
                        </div>
                      )}
                      <div
                        className={`max-w-[75%] px-4 py-2.5 rounded-2xl ${
                          message.sender === "user"
                            ? "rounded-br-sm"
                            : "rounded-bl-sm"
                        }`}
                        style={{
                          backgroundColor: message.sender === "user" ? COLORS.gold : "white",
                          color: message.sender === "user" ? "white" : COLORS.dark,
                          fontFamily: FONTS.sans,
                          fontSize: "0.875rem",
                          boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
                        }}
                      >
                        {message.text}
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Quick Replies */}
                <div className="px-4 py-3 border-t" style={{ borderColor: `${COLORS.gold}15`, backgroundColor: "white" }}>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {quickReplies.map((reply, index) => (
                      <button
                        key={index}
                        onClick={() => handleQuickReply(reply.text)}
                        className="text-xs px-3 py-1.5 rounded-full border transition-all hover:scale-105 hover:shadow-md"
                        style={{
                          borderColor: `${COLORS.gold}30`,
                          backgroundColor: `${COLORS.gold}10`,
                          color: COLORS.gold,
                          fontFamily: FONTS.sans,
                        }}
                      >
                        <span className="mr-1">{reply.icon}</span>
                        {reply.text}
                      </button>
                    ))}
                  </div>

                  {/* Input Area */}
                  <div className="flex items-center gap-2">
                    <Input
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleSendMessage(inputValue)}
                      placeholder="Magtanong ng ano man..."
                      className="flex-1 border-2 focus:outline-none"
                      style={{
                        borderColor: `${COLORS.gold}30`,
                        fontFamily: FONTS.sans,
                        fontSize: "0.875rem",
                      }}
                    />
                    <Button
                      onClick={() => handleSendMessage(inputValue)}
                      disabled={!inputValue.trim()}
                      className="h-9 w-9 p-0 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        backgroundColor: COLORS.gold,
                        opacity: inputValue.trim() ? 1 : 0.5,
                        cursor: inputValue.trim() ? "pointer" : "not-allowed",
                      }}
                    >
                      <Send className="w-4 h-4 text-white" />
                    </Button>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

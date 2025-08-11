import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const ChatAssistant = ({ isOpen, onToggle, currentStep }) => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef?.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Initialize with welcome message
    if (messages?.length === 0) {
      const welcomeMessage = {
        id: 1,
        type: 'bot',
        content: `Hi! I'm your appointment booking assistant. I'm here to help you through the process. Currently, you're on step ${currentStep}. How can I assist you?`,
        timestamp: new Date(),
        suggestions: [
          'How do I choose the right doctor?','What payment methods are accepted?','Can I reschedule my appointment?','How does the queue system work?'
        ]
      };
      setMessages([welcomeMessage]);
    }
  }, [currentStep, messages?.length]);

  const getContextualHelp = (step) => {
    const helpMap = {
      1: {
        content: `You're selecting a department. Here are some tips:\n\n• Choose based on your symptoms or condition\n• Check wait times for each department\n• OPD is for general consultations\n• Specialized departments for specific conditions`,
        suggestions: [
          'Which department should I choose?','What is the difference between departments?','How are wait times calculated?'
        ]
      },
      2: {
        content: `You're selecting a doctor. Our AI recommendations are based on:\n\n• Your medical history\n• Doctor availability\n• Patient reviews and ratings\n• Specialization match`,
        suggestions: [
          'Why is this doctor recommended?',
          'Can I see doctor qualifications?',
          'How are ratings calculated?'
        ]
      },
      3: {
        content: `You're choosing a time slot. Color coding means:\n\n• Green: Immediate availability\n• Yellow: Short wait time\n• Red: Longer wait time\n• Sparkle icon: AI recommended`,
        suggestions: [
          'What do the colors mean?','How accurate are wait times?','Can I get traffic alerts?'
        ]
      },
      4: {
        content: `You're completing payment. We support:\n\n• Credit/Debit cards\n• Digital wallets\n• Insurance direct billing\n• UPI payments`,
        suggestions: [
          'Is my payment information secure?',
          'How does insurance billing work?',
          'Can I get a receipt?'
        ]
      }
    };
    return helpMap?.[step] || helpMap?.[1];
  };

  const generateBotResponse = (userMessage) => {
    const lowerMessage = userMessage?.toLowerCase();
    
    if (lowerMessage?.includes('doctor') && lowerMessage?.includes('choose')) {
      return {
        content: `Great question! Here's how to choose the right doctor:\n\n• Look for the "Recommended" badge - our AI suggests doctors based on your needs\n• Check ratings and reviews from other patients\n• Consider experience level and specializations\n• Review next available appointment times\n\nOur AI considers your medical history and current symptoms to make the best recommendations.`,
        suggestions: ['Tell me about AI recommendations', 'How are doctors rated?', 'Can I see doctor schedules?']
      };
    }
    
    if (lowerMessage?.includes('payment') || lowerMessage?.includes('pay')) {
      return {
        content: `We accept multiple payment methods:\n\n• Credit/Debit Cards (Visa, Mastercard, Amex)\n• Digital Wallets (Apple Pay, Google Pay, PayPal)\n• Insurance Direct Billing (80% coverage)\n• UPI Payments (PhonePe, Google Pay, Paytm)\n\nAll payments are secured with 256-bit SSL encryption.`,
        suggestions: ['How does insurance work?', 'Is my card information safe?', 'Can I pay later?']
      };
    }
    
    if (lowerMessage?.includes('queue') || lowerMessage?.includes('wait')) {
      return {
        content: `Our smart queue system works like this:\n\n• Real-time position tracking\n• Dynamic wait time predictions\n• SMS/push notifications for updates\n• Traffic-aware departure alerts\n\nYou'll get your queue position immediately after booking and can track it live through our app.`,
        suggestions: ['How accurate are wait times?', 'Can I leave and come back?', 'What if I\'m running late?']
      };
    }
    
    if (lowerMessage?.includes('reschedule') || lowerMessage?.includes('cancel')) {
      return {
        content: `You can reschedule or cancel your appointment:\n\n• Free cancellation up to 2 hours before appointment\n• Reschedule up to 24 hours in advance\n• Full refund for cancellations\n• Easy rebooking with saved preferences\n\nJust go to your dashboard or use the link in your confirmation email.`,
        suggestions: ['What are the cancellation fees?', 'How do I reschedule?', 'Can I get a refund?']
      };
    }
    
    if (lowerMessage?.includes('insurance')) {
      return {
        content: `Insurance integration is seamless:\n\n• 80% coverage for most consultations\n• Direct billing - no upfront payment\n• Real-time verification\n• Automatic claim processing\n\nJust check the insurance option during payment and enter your policy details.`,
        suggestions: ['Which insurances are accepted?', 'How long does verification take?', 'What if my insurance is denied?']
      };
    }
    
    // Default response
    return {
      content: `I understand you're asking about "${userMessage}". Let me help you with that!\n\n${getContextualHelp(currentStep)?.content}`,
      suggestions: getContextualHelp(currentStep)?.suggestions
    };
  };

  const handleSendMessage = async () => {
    if (!inputMessage?.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // Simulate bot typing delay
    setTimeout(() => {
      const botResponse = generateBotResponse(inputMessage);
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: botResponse?.content,
        timestamp: new Date(),
        suggestions: botResponse?.suggestions
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSuggestionClick = (suggestion) => {
    setInputMessage(suggestion);
    handleSendMessage();
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={onToggle}
        className="fixed bottom-6 left-6 w-14 h-14 bg-primary text-white rounded-full medical-shadow-lg hover:scale-105 medical-transition z-90"
        title="Chat Assistant"
      >
        <Icon name="MessageCircle" size={24} className="mx-auto" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 left-6 w-80 h-96 bg-surface border border-border rounded-lg medical-shadow-lg z-90 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <Icon name="Bot" size={16} color="white" />
          </div>
          <div>
            <h4 className="font-medium text-text-primary">Assistant</h4>
            <p className="text-xs text-text-secondary">Always here to help</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" onClick={onToggle}>
          <Icon name="X" size={16} />
        </Button>
      </div>
      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages?.map((message) => (
          <div
            key={message?.id}
            className={`flex ${message?.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] p-3 rounded-lg ${
                message?.type === 'user' ?'bg-primary text-white' :'bg-muted text-text-primary'
              }`}
            >
              <p className="text-sm whitespace-pre-line">{message?.content}</p>
              <p className="text-xs opacity-70 mt-1">
                {message?.timestamp?.toLocaleTimeString('en-US', {
                  hour: 'numeric',
                  minute: '2-digit'
                })}
              </p>
            </div>
          </div>
        ))}

        {/* Suggestions */}
        {messages?.length > 0 && messages?.[messages?.length - 1]?.type === 'bot' && messages?.[messages?.length - 1]?.suggestions && (
          <div className="space-y-2">
            <p className="text-xs text-text-secondary">Quick questions:</p>
            {messages?.[messages?.length - 1]?.suggestions?.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="block w-full text-left p-2 text-xs bg-muted hover:bg-primary/10 rounded border border-border hover:border-primary/50 medical-transition"
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-muted p-3 rounded-lg">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-text-secondary rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-text-secondary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>
      {/* Input */}
      <div className="p-4 border-t border-border">
        <div className="flex space-x-2">
          <Input
            value={inputMessage}
            onChange={(e) => setInputMessage(e?.target?.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask me anything..."
            className="flex-1"
          />
          <Button
            onClick={handleSendMessage}
            size="icon"
            disabled={!inputMessage?.trim()}
          >
            <Icon name="Send" size={16} />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatAssistant;
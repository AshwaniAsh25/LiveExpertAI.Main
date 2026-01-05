import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LucideSearch,
    LucideSend,
    LucidePaperclip,
    LucideSmile,
    LucideMoreVertical,
    LucidePhone,
    LucideVideo,
    LucideImage,
    LucideFile,
    LucideCheck,
    LucideCheckCheck,
    LucideX
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { useAppSelector } from '@/app/hooks';

// Mock conversations
const mockConversations = [
    {
        id: '1',
        userId: 'user1',
        name: 'Rahul Sharma',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
        role: 'tutor',
        lastMessage: 'Sure, I can help you with that!',
        timestamp: '2026-01-03T00:15:00',
        unread: 2,
        online: true,
        typing: false,
    },
    {
        id: '2',
        userId: 'user2',
        name: 'Priya Patel',
        avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
        role: 'tutor',
        lastMessage: 'The session was great, thank you!',
        timestamp: '2026-01-02T22:30:00',
        unread: 0,
        online: false,
        typing: false,
    },
    {
        id: '3',
        userId: 'user3',
        name: 'Anjali Gupta',
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
        role: 'student',
        lastMessage: 'When is our next session?',
        timestamp: '2026-01-02T18:45:00',
        unread: 1,
        online: true,
        typing: true,
    },
];

// Mock messages
const mockMessages = {
    '1': [
        {
            id: 'm1',
            senderId: 'user1',
            content: 'Hi! I have a question about the React course.',
            timestamp: '2026-01-03T00:10:00',
            read: true,
            type: 'text',
        },
        {
            id: 'm2',
            senderId: 'me',
            content: 'Of course! What would you like to know?',
            timestamp: '2026-01-03T00:12:00',
            read: true,
            type: 'text',
        },
        {
            id: 'm3',
            senderId: 'user1',
            content: 'Can you explain hooks in more detail?',
            timestamp: '2026-01-03T00:14:00',
            read: true,
            type: 'text',
        },
        {
            id: 'm4',
            senderId: 'me',
            content: 'Sure, I can help you with that!',
            timestamp: '2026-01-03T00:15:00',
            read: false,
            type: 'text',
        },
    ],
    '2': [
        {
            id: 'm5',
            senderId: 'user2',
            content: 'Thank you for the session today!',
            timestamp: '2026-01-02T22:00:00',
            read: true,
            type: 'text',
        },
        {
            id: 'm6',
            senderId: 'me',
            content: 'You\'re welcome! Keep practicing.',
            timestamp: '2026-01-02T22:15:00',
            read: true,
            type: 'text',
        },
        {
            id: 'm7',
            senderId: 'user2',
            content: 'The session was great, thank you!',
            timestamp: '2026-01-02T22:30:00',
            read: true,
            type: 'text',
        },
    ],
    '3': [
        {
            id: 'm8',
            senderId: 'user3',
            content: 'When is our next session?',
            timestamp: '2026-01-02T18:45:00',
            read: false,
            type: 'text',
        },
    ],
};

const Messages = () => {
    const { user } = useAppSelector(state => state.auth);
    const navigate = useNavigate();
    const [conversations, setConversations] = useState(mockConversations);
    const [activeConversation, setActiveConversation] = useState<string | null>('1');
    const [messages, setMessages] = useState<any>(mockMessages);
    const [messageInput, setMessageInput] = useState('');
    const [searchQuery, setSearchQuery] = useState('');
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const activeChat = conversations.find(c => c.id === activeConversation);
    const activeMessages = activeConversation ? messages[activeConversation] || [] : [];

    const filteredConversations = conversations.filter(conv =>
        conv.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [activeMessages]);

    const sendMessage = () => {
        if (!messageInput.trim() || !activeConversation) return;

        const newMessage = {
            id: `m${Date.now()}`,
            senderId: 'me',
            content: messageInput,
            timestamp: new Date().toISOString(),
            read: false,
            type: 'text',
        };

        setMessages({
            ...messages,
            [activeConversation]: [...(messages[activeConversation] || []), newMessage],
        });

        // Update last message in conversation
        setConversations(conversations.map(conv =>
            conv.id === activeConversation
                ? { ...conv, lastMessage: messageInput, timestamp: newMessage.timestamp }
                : conv
        ));

        setMessageInput('');
        toast.success('Message sent!');

        // TODO: Send via SignalR
        // hubConnection.invoke('SendMessage', activeConversation, messageInput);
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    return (
        <div className="h-[calc(100vh-120px)] max-w-[1600px] mx-auto">
            <div className="bg-card border rounded-[40px] overflow-hidden shadow-sm h-full flex">
                {/* Conversations Sidebar */}
                <div className="w-full md:w-96 border-r flex flex-col bg-muted/20">
                    {/* Sidebar Header */}
                    <div className="p-6 border-b bg-background">
                        <h2 className="text-2xl font-bold mb-4">Messages</h2>
                        <div className="relative">
                            <LucideSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search conversations..."
                                className="w-full pl-10 pr-4 py-3 bg-muted/50 border-none rounded-2xl text-sm outline-none focus:ring-2 focus:ring-primary/20"
                            />
                        </div>
                    </div>

                    {/* Conversations List */}
                    <div className="flex-1 overflow-y-auto">
                        {filteredConversations.map((conv) => (
                            <ConversationItem
                                key={conv.id}
                                conversation={conv}
                                active={activeConversation === conv.id}
                                onClick={() => setActiveConversation(conv.id)}
                            />
                        ))}
                        {filteredConversations.length === 0 && (
                            <div className="py-20 text-center">
                                <p className="text-muted-foreground text-sm">No conversations found</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Chat Area */}
                {activeChat ? (
                    <div className="flex-1 flex flex-col">
                        {/* Chat Header */}
                        <div className="p-6 border-b bg-background flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="relative">
                                    <img
                                        src={activeChat.avatar}
                                        alt={activeChat.name}
                                        className="w-12 h-12 rounded-full object-cover"
                                    />
                                    {activeChat.online && (
                                        <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background" />
                                    )}
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">{activeChat.name}</h3>
                                    <p className="text-xs text-muted-foreground">
                                        {activeChat.typing ? (
                                            <span className="text-primary font-medium">Typing...</span>
                                        ) : activeChat.online ? (
                                            'Online'
                                        ) : (
                                            'Offline'
                                        )}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <button className="p-3 hover:bg-muted rounded-xl transition-colors">
                                    <LucidePhone className="w-5 h-5 text-muted-foreground" />
                                </button>
                                <button
                                    onClick={() => navigate(`/video-session/${activeChat.id}`)}
                                    className="p-3 hover:bg-muted rounded-xl transition-colors"
                                >
                                    <LucideVideo className="w-5 h-5 text-muted-foreground" />
                                </button>
                                <button className="p-3 hover:bg-muted rounded-xl transition-colors">
                                    <LucideMoreVertical className="w-5 h-5 text-muted-foreground" />
                                </button>
                            </div>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-muted/10">
                            <AnimatePresence>
                                {activeMessages.map((message: any, index: number) => (
                                    <MessageBubble
                                        key={message.id}
                                        message={message}
                                        isOwn={message.senderId === 'me'}
                                        showAvatar={
                                            index === 0 ||
                                            activeMessages[index - 1]?.senderId !== message.senderId
                                        }
                                        avatar={message.senderId === 'me' ? user?.avatar : activeChat.avatar}
                                    />
                                ))}
                            </AnimatePresence>
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Message Input */}
                        <div className="p-6 border-t bg-background">
                            <div className="flex items-end gap-3">
                                <button className="p-3 hover:bg-muted rounded-xl transition-colors">
                                    <LucidePaperclip className="w-5 h-5 text-muted-foreground" />
                                </button>
                                <button className="p-3 hover:bg-muted rounded-xl transition-colors">
                                    <LucideImage className="w-5 h-5 text-muted-foreground" />
                                </button>

                                <div className="flex-1 relative">
                                    <textarea
                                        value={messageInput}
                                        onChange={(e) => setMessageInput(e.target.value)}
                                        onKeyPress={handleKeyPress}
                                        placeholder="Type a message..."
                                        rows={1}
                                        className="w-full px-4 py-3 pr-12 bg-muted/50 border-none rounded-2xl text-sm outline-none focus:ring-2 focus:ring-primary/20 resize-none max-h-32"
                                    />
                                    <button className="absolute right-3 bottom-3 hover:scale-110 transition-transform">
                                        <LucideSmile className="w-5 h-5 text-muted-foreground" />
                                    </button>
                                </div>

                                <Button
                                    onClick={sendMessage}
                                    disabled={!messageInput.trim()}
                                    className="rounded-2xl px-6 py-3"
                                >
                                    <LucideSend className="w-5 h-5" />
                                </Button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="flex-1 flex items-center justify-center bg-muted/10">
                        <div className="text-center">
                            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                                <LucideSearch className="w-12 h-12 text-primary" />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Select a conversation</h3>
                            <p className="text-muted-foreground text-sm">
                                Choose a conversation from the sidebar to start messaging
                            </p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

// Conversation Item Component
const ConversationItem = ({ conversation, active, onClick }: any) => {
    const formatTime = (timestamp: string) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diff = now.getTime() - date.getTime();
        const hours = Math.floor(diff / (1000 * 60 * 60));

        if (hours < 1) return 'Just now';
        if (hours < 24) return `${hours}h ago`;
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    return (
        <button
            onClick={onClick}
            className={`w-full p-4 flex items-center gap-4 hover:bg-muted/50 transition-colors border-b ${active ? 'bg-primary/5 border-l-4 border-l-primary' : ''
                }`}
        >
            <div className="relative shrink-0">
                <img
                    src={conversation.avatar}
                    alt={conversation.name}
                    className="w-14 h-14 rounded-full object-cover"
                />
                {conversation.online && (
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background" />
                )}
            </div>

            <div className="flex-1 min-w-0 text-left">
                <div className="flex items-center justify-between mb-1">
                    <h4 className="font-bold text-sm truncate">{conversation.name}</h4>
                    <span className="text-[10px] text-muted-foreground">
                        {formatTime(conversation.timestamp)}
                    </span>
                </div>
                <p className={`text-xs truncate ${conversation.unread > 0 ? 'font-bold text-foreground' : 'text-muted-foreground'}`}>
                    {conversation.typing ? (
                        <span className="text-primary">Typing...</span>
                    ) : (
                        conversation.lastMessage
                    )}
                </p>
            </div>

            {conversation.unread > 0 && (
                <div className="shrink-0 w-5 h-5 bg-primary rounded-full flex items-center justify-center">
                    <span className="text-white text-[10px] font-bold">{conversation.unread}</span>
                </div>
            )}
        </button>
    );
};

// Message Bubble Component
const MessageBubble = ({ message, isOwn, showAvatar, avatar }: any) => {
    const formatTime = (timestamp: string) => {
        return new Date(timestamp).toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true,
        });
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-3 ${isOwn ? 'flex-row-reverse' : 'flex-row'}`}
        >
            {showAvatar ? (
                <img
                    src={avatar || 'https://via.placeholder.com/40'}
                    alt="Avatar"
                    className="w-8 h-8 rounded-full object-cover shrink-0"
                />
            ) : (
                <div className="w-8 shrink-0" />
            )}

            <div className={`flex flex-col ${isOwn ? 'items-end' : 'items-start'} max-w-[70%]`}>
                <div
                    className={`px-4 py-3 rounded-2xl ${isOwn
                            ? 'bg-primary text-white rounded-br-sm'
                            : 'bg-white border rounded-bl-sm'
                        }`}
                >
                    <p className="text-sm whitespace-pre-wrap break-words">{message.content}</p>
                </div>
                <div className="flex items-center gap-1 mt-1 px-2">
                    <span className="text-[10px] text-muted-foreground">
                        {formatTime(message.timestamp)}
                    </span>
                    {isOwn && (
                        <span>
                            {message.read ? (
                                <LucideCheckCheck className="w-3 h-3 text-primary" />
                            ) : (
                                <LucideCheck className="w-3 h-3 text-muted-foreground" />
                            )}
                        </span>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default Messages;

import React from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { addMessage } from '@/features/chat/chatSlice';
import { LucideSend, LucidePaperclip, LucideMoreVertical, LucidePhone, LucideVideo } from 'lucide-react';
import { Button } from '@/components/common/Button';

const ChatWindow = () => {
    const [inputText, setInputText] = React.useState('');
    const dispatch = useAppDispatch();
    const { conversations, activeConversationId } = useAppSelector((state) => state.chat);
    const activeConv = conversations.find(c => c.id === activeConversationId);
    const scrollRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [activeConv?.messages]);

    const handleSend = () => {
        if (!inputText.trim() || !activeConversationId) return;

        const newMessage = {
            id: Math.random().toString(36).substr(2, 9),
            senderId: 'me',
            content: inputText,
            timestamp: new Date().toISOString(),
            status: 'sent' as const
        };

        dispatch(addMessage({ conversationId: activeConversationId, message: newMessage }));
        setInputText('');

        // Simulate response
        setTimeout(() => {
            dispatch(addMessage({
                conversationId: activeConversationId,
                message: {
                    id: Math.random().toString(36).substr(2, 9),
                    senderId: activeConv?.participantId || 'system',
                    content: 'Got it! I will check that for you.',
                    timestamp: new Date().toISOString(),
                    status: 'sent'
                }
            }));
        }, 2000);
    };

    if (!activeConv) {
        return (
            <div className="flex-1 flex flex-col items-center justify-center bg-muted/10 text-muted-foreground p-8 text-center">
                <div className="w-20 h-20 bg-muted/20 rounded-full flex items-center justify-center mb-4">
                    <LucideSend className="w-8 h-8 opacity-20" />
                </div>
                <h3 className="text-lg font-bold">Your Messages</h3>
                <p className="text-sm max-w-xs mt-2">Select a conversation from the sidebar to start chatting with your experts.</p>
            </div>
        );
    }

    return (
        <div className="flex-1 flex flex-col h-full bg-background relative">
            {/* Chat Header */}
            <div className="p-4 border-b flex items-center justify-between bg-white/80 backdrop-blur-md sticky top-0 z-10">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <img src={activeConv.participantAvatar} alt={activeConv.participantName} className="w-10 h-10 rounded-full object-cover" />
                        <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-white rounded-full" />
                    </div>
                    <div>
                        <h3 className="font-bold text-sm leading-none">{activeConv.participantName}</h3>
                        <p className="text-[10px] text-green-600 font-bold mt-1">Online</p>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" className="rounded-full w-9 h-9 p-0 bg-muted/50"><LucidePhone className="w-4 h-4" /></Button>
                    <Button variant="ghost" size="sm" className="rounded-full w-9 h-9 p-0 bg-muted/50"><LucideVideo className="w-4 h-4" /></Button>
                    <Button variant="ghost" size="sm" className="rounded-full w-9 h-9 p-0 bg-muted/50"><LucideMoreVertical className="w-4 h-4" /></Button>
                </div>
            </div>

            {/* Messages List */}
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/50"
            >
                {activeConv.messages.map((msg, idx) => {
                    const isMe = msg.senderId === 'me';
                    return (
                        <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-sm shadow-sm ${isMe
                                    ? 'bg-primary text-white rounded-tr-none'
                                    : 'bg-white border rounded-tl-none text-slate-700'
                                }`}>
                                {msg.content}
                                <div className={`text-[10px] mt-1 text-right ${isMe ? 'opacity-70' : 'text-muted-foreground'}`}>
                                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Input Area */}
            <div className="p-4 border-t bg-white">
                <div className="flex items-center gap-2 bg-muted/50 rounded-2xl p-2 pr-3">
                    <Button variant="ghost" size="sm" className="rounded-full w-9 h-9 p-0 hover:bg-muted text-muted-foreground">
                        <LucidePaperclip className="w-4 h-4" />
                    </Button>
                    <input
                        type="text"
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Type your message..."
                        className="flex-1 bg-transparent border-none py-2 text-sm focus:ring-0 outline-none"
                    />
                    <Button
                        onClick={handleSend}
                        disabled={!inputText.trim()}
                        className="rounded-xl h-10 w-10 p-0 shadow-lg shadow-primary/20"
                    >
                        <LucideSend className="w-4 h-4" />
                    </Button>
                </div>
            </div>
        </div>
    );
};

export default ChatWindow;

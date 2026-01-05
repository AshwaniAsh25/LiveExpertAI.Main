import React from 'react';
import { useAppDispatch, useAppSelector } from '@/app/hooks';
import { setActiveConversation } from '@/features/chat/chatSlice';
import { LucideSearch } from 'lucide-react';

const ChatSidebar = () => {
    const dispatch = useAppDispatch();
    const { conversations, activeConversationId } = useAppSelector((state) => state.chat);

    return (
        <div className="h-full flex flex-col bg-card border-r w-full md:w-80">
            <div className="p-4 border-b">
                <h2 className="text-xl font-bold mb-4">Messages</h2>
                <div className="relative">
                    <LucideSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                    <input
                        type="text"
                        placeholder="Search conversations..."
                        className="w-full bg-muted/50 border-none rounded-xl py-2 pl-10 pr-4 text-sm focus:ring-1 focus:ring-primary outline-none"
                    />
                </div>
            </div>

            <div className="flex-1 overflow-y-auto">
                {conversations.map((conv) => (
                    <button
                        key={conv.id}
                        onClick={() => dispatch(setActiveConversation(conv.id))}
                        className={`w-full p-4 flex items-center gap-3 hover:bg-muted/50 transition-colors relative ${activeConversationId === conv.id ? 'bg-primary/5 after:absolute after:left-0 after:top-0 after:bottom-0 after:w-1 after:bg-primary' : ''
                            }`}
                    >
                        <div className="relative shrink-0">
                            <img src={conv.participantAvatar} alt={conv.participantName} className="w-12 h-12 rounded-full object-cover" />
                            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
                        </div>
                        <div className="flex-1 text-left min-w-0">
                            <div className="flex justify-between items-center mb-0.5">
                                <span className="font-bold text-sm truncate">{conv.participantName}</span>
                                <span className="text-[10px] text-muted-foreground">12:45 PM</span>
                            </div>
                            <p className="text-xs text-muted-foreground truncate">{conv.lastMessage || 'No messages yet'}</p>
                        </div>
                        {conv.unreadCount > 0 && (
                            <div className="bg-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                                {conv.unreadCount}
                            </div>
                        )}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default ChatSidebar;

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Message {
    id: string;
    senderId: string;
    content: string;
    timestamp: string;
    status: 'sent' | 'delivered' | 'read';
}

export interface Conversation {
    id: string;
    participantId: string;
    participantName: string;
    participantAvatar: string;
    lastMessage?: string;
    unreadCount: number;
    messages: Message[];
}

interface ChatState {
    conversations: Conversation[];
    activeConversationId: string | null;
}

const initialState: ChatState = {
    conversations: [
        {
            id: '1',
            participantId: 'tutor_1',
            participantName: 'Rahul Sharma',
            participantAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
            unreadCount: 2,
            lastMessage: 'Looking forward to our session tomorrow!',
            messages: [
                { id: 'm1', senderId: 'tutor_1', content: 'Hi there! How can I help you today?', timestamp: new Date(Date.now() - 3600000).toISOString(), status: 'read' },
                { id: 'm2', senderId: 'me', content: 'Hi Rahul, I wanted to ask about the Algebra session.', timestamp: new Date(Date.now() - 3000000).toISOString(), status: 'read' },
                { id: 'm3', senderId: 'tutor_1', content: 'Sure, we can cover quadratics.', timestamp: new Date(Date.now() - 2000000).toISOString(), status: 'read' },
                { id: 'm4', senderId: 'tutor_1', content: 'Looking forward to our session tomorrow!', timestamp: new Date(Date.now() - 1000000).toISOString(), status: 'read' },
            ]
        },
        {
            id: '2',
            participantId: 'tutor_2',
            participantName: 'Priya Patel',
            participantAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
            unreadCount: 0,
            lastMessage: 'The recording is available now.',
            messages: []
        }
    ],
    activeConversationId: '1',
};

const chatSlice = createSlice({
    name: 'chat',
    initialState,
    reducers: {
        setActiveConversation: (state, action: PayloadAction<string>) => {
            state.activeConversationId = action.payload;
            const conv = state.conversations.find(c => c.id === action.payload);
            if (conv) conv.unreadCount = 0;
        },
        addMessage: (state, action: PayloadAction<{ conversationId: string; message: Message }>) => {
            const conv = state.conversations.find(c => c.id === action.payload.conversationId);
            if (conv) {
                conv.messages.push(action.payload.message);
                conv.lastMessage = action.payload.message.content;
                if (state.activeConversationId !== action.payload.conversationId) {
                    conv.unreadCount += 1;
                }
            }
        },
        setConversations: (state, action: PayloadAction<Conversation[]>) => {
            state.conversations = action.payload;
        },
    },
});

export const { setActiveConversation, addMessage, setConversations } = chatSlice.actions;
export default chatSlice.reducer;

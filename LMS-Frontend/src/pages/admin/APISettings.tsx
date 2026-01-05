import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    LucideSave,
    LucideEye,
    LucideEyeOff,
    LucideKey,
    LucideServer,
    LucideMail,
    LucideMessageSquare,
    LucideCalendar,
    LucideCloud,
    LucideShield
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { toast } from 'react-hot-toast';

interface APICredential {
    key: string;
    label: string;
    value: string;
    isSecret: boolean;
    category: string;
    icon: React.ReactNode;
}

const AdminAPISettings = () => {
    const [showSecrets, setShowSecrets] = useState<{ [key: string]: boolean }>({});
    const [credentials, setCredentials] = useState<APICredential[]>([
        // Payment
        { key: 'razorpay_key_id', label: 'Razorpay Key ID', value: 'rzp_test_1234567890', isSecret: false, category: 'Payment', icon: <LucideKey className="w-5 h-5" /> },
        { key: 'razorpay_key_secret', label: 'Razorpay Key Secret', value: 'secret_1234567890abcdef', isSecret: true, category: 'Payment', icon: <LucideShield className="w-5 h-5" /> },

        // Real-time Communication
        { key: 'signalr_hub_url', label: 'SignalR Hub URL', value: 'https://api.liveexpert.ai/hubs/chat', isSecret: false, category: 'Real-time', icon: <LucideServer className="w-5 h-5" /> },
        { key: 'signalr_access_token', label: 'SignalR Access Token', value: 'token_abcdef1234567890', isSecret: true, category: 'Real-time', icon: <LucideShield className="w-5 h-5" /> },

        // Email Service
        { key: 'smtp_host', label: 'SMTP Host', value: 'smtp.gmail.com', isSecret: false, category: 'Email', icon: <LucideMail className="w-5 h-5" /> },
        { key: 'smtp_port', label: 'SMTP Port', value: '587', isSecret: false, category: 'Email', icon: <LucideServer className="w-5 h-5" /> },
        { key: 'smtp_username', label: 'SMTP Username', value: 'noreply@liveexpert.ai', isSecret: false, category: 'Email', icon: <LucideMail className="w-5 h-5" /> },
        { key: 'smtp_password', label: 'SMTP Password', value: 'password123456', isSecret: true, category: 'Email', icon: <LucideShield className="w-5 h-5" /> },

        // WhatsApp
        { key: 'whatsapp_api_key', label: 'WhatsApp API Key', value: 'whatsapp_key_1234567890', isSecret: true, category: 'WhatsApp', icon: <LucideMessageSquare className="w-5 h-5" /> },
        { key: 'whatsapp_phone_number', label: 'WhatsApp Phone Number', value: '+919876543210', isSecret: false, category: 'WhatsApp', icon: <LucideMessageSquare className="w-5 h-5" /> },

        // Calendar OAuth
        { key: 'google_client_id', label: 'Google Client ID', value: 'google_client_1234567890', isSecret: false, category: 'Calendar', icon: <LucideCalendar className="w-5 h-5" /> },
        { key: 'google_client_secret', label: 'Google Client Secret', value: 'google_secret_abcdef', isSecret: true, category: 'Calendar', icon: <LucideShield className="w-5 h-5" /> },
        { key: 'outlook_client_id', label: 'Outlook Client ID', value: 'outlook_client_1234567890', isSecret: false, category: 'Calendar', icon: <LucideCalendar className="w-5 h-5" /> },
        { key: 'outlook_client_secret', label: 'Outlook Client Secret', value: 'outlook_secret_abcdef', isSecret: true, category: 'Calendar', icon: <LucideShield className="w-5 h-5" /> },

        // Cloud Storage
        { key: 's3_bucket_name', label: 'S3 Bucket Name', value: 'liveexpert-uploads', isSecret: false, category: 'Storage', icon: <LucideCloud className="w-5 h-5" /> },
        { key: 's3_access_key', label: 'S3 Access Key', value: 'AKIAIOSFODNN7EXAMPLE', isSecret: false, category: 'Storage', icon: <LucideKey className="w-5 h-5" /> },
        { key: 's3_secret_key', label: 'S3 Secret Key', value: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY', isSecret: true, category: 'Storage', icon: <LucideShield className="w-5 h-5" /> },
        { key: 's3_region', label: 'S3 Region', value: 'ap-south-1', isSecret: false, category: 'Storage', icon: <LucideCloud className="w-5 h-5" /> },
    ]);

    const [editedValues, setEditedValues] = useState<{ [key: string]: string }>({});

    const categories = ['Payment', 'Real-time', 'Email', 'WhatsApp', 'Calendar', 'Storage'];

    const toggleSecret = (key: string) => {
        setShowSecrets(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const handleChange = (key: string, value: string) => {
        setEditedValues(prev => ({ ...prev, [key]: value }));
    };

    const handleSave = async () => {
        try {
            // TODO: API call to save credentials
            await new Promise(resolve => setTimeout(resolve, 1000));

            // Update credentials with edited values
            setCredentials(credentials.map(cred => ({
                ...cred,
                value: editedValues[cred.key] || cred.value
            })));

            setEditedValues({});
            toast.success('API credentials saved successfully!');
        } catch (error) {
            toast.error('Failed to save credentials');
        }
    };

    const getCategoryColor = (category: string) => {
        const colors: { [key: string]: string } = {
            'Payment': 'from-green-500 to-green-600',
            'Real-time': 'from-blue-500 to-blue-600',
            'Email': 'from-purple-500 to-purple-600',
            'WhatsApp': 'from-green-500 to-green-600',
            'Calendar': 'from-orange-500 to-orange-600',
            'Storage': 'from-cyan-500 to-cyan-600',
        };
        return colors[category] || 'from-gray-500 to-gray-600';
    };

    return (
        <div className="max-w-6xl mx-auto space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">API & Credentials Settings</h1>
                    <p className="text-muted-foreground text-sm mt-1">
                        Manage all third-party API keys and credentials
                    </p>
                </div>
                <Button
                    onClick={handleSave}
                    disabled={Object.keys(editedValues).length === 0}
                    className="rounded-2xl px-6 font-bold shadow-lg shadow-primary/20"
                >
                    <LucideSave className="w-5 h-5 mr-2" /> Save Changes
                </Button>
            </div>

            {/* Categories */}
            {categories.map((category) => {
                const categoryCredentials = credentials.filter(c => c.category === category);
                if (categoryCredentials.length === 0) return null;

                return (
                    <div key={category} className="bg-card border rounded-[32px] overflow-hidden">
                        <div className={`bg-gradient-to-r ${getCategoryColor(category)} text-white p-6`}>
                            <h2 className="text-xl font-bold">{category} Configuration</h2>
                            <p className="text-sm opacity-90 mt-1">
                                {categoryCredentials.length} credential{categoryCredentials.length !== 1 ? 's' : ''}
                            </p>
                        </div>

                        <div className="p-6 space-y-4">
                            {categoryCredentials.map((credential) => (
                                <div
                                    key={credential.key}
                                    className="bg-muted/30 rounded-2xl p-6 hover:bg-muted/50 transition-colors"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                                            {credential.icon}
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <label className="block text-sm font-bold mb-2">
                                                {credential.label}
                                            </label>

                                            <div className="relative">
                                                <input
                                                    type={credential.isSecret && !showSecrets[credential.key] ? 'password' : 'text'}
                                                    value={editedValues[credential.key] ?? credential.value}
                                                    onChange={(e) => handleChange(credential.key, e.target.value)}
                                                    className="w-full px-4 py-3 pr-12 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all font-mono text-sm"
                                                    placeholder={`Enter ${credential.label}`}
                                                />

                                                {credential.isSecret && (
                                                    <button
                                                        type="button"
                                                        onClick={() => toggleSecret(credential.key)}
                                                        className="absolute right-3 top-1/2 -translate-y-1/2 p-2 hover:bg-gray-100 rounded-xl transition-colors"
                                                    >
                                                        {showSecrets[credential.key] ? (
                                                            <LucideEyeOff className="w-4 h-4 text-muted-foreground" />
                                                        ) : (
                                                            <LucideEye className="w-4 h-4 text-muted-foreground" />
                                                        )}
                                                    </button>
                                                )}
                                            </div>

                                            <p className="text-xs text-muted-foreground mt-2">
                                                Key: <code className="bg-muted px-2 py-1 rounded">{credential.key}</code>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                );
            })}

            {/* Warning */}
            <div className="bg-yellow-50 border-2 border-yellow-200 rounded-3xl p-6">
                <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-yellow-100 text-yellow-600 flex items-center justify-center shrink-0">
                        <LucideShield className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="font-bold text-yellow-900 mb-2">Security Warning</h3>
                        <p className="text-sm text-yellow-800 leading-relaxed">
                            These credentials are sensitive and should be kept secure. Never share them publicly
                            or commit them to version control. Changes to these settings will affect the entire
                            application. Make sure to test thoroughly after updating any credentials.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminAPISettings;

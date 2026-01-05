import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    LucideUser,
    LucideLock,
    LucideBell,
    LucideShield,
    LucideCalendar,
    LucideTrash2,
    LucideEye,
    LucideEyeOff,
    LucideCheck,
    LucideX,
    LucideSave
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'react-hot-toast';
import { useAppSelector } from '@/app/hooks';

const profileSchema = z.object({
    fullName: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    phone: z.string().min(10, 'Invalid phone number'),
    whatsapp: z.string().optional(),
    country: z.string().min(1, 'Please select a country'),
    timezone: z.string().min(1, 'Please select a timezone'),
});

const passwordSchema = z.object({
    currentPassword: z.string().min(1, 'Current password is required'),
    newPassword: z.string()
        .min(8, 'Password must be at least 8 characters')
        .regex(/[A-Z]/, 'Must contain uppercase letter')
        .regex(/[a-z]/, 'Must contain lowercase letter')
        .regex(/[0-9]/, 'Must contain number'),
    confirmPassword: z.string(),
}).refine((data) => data.newPassword === data.confirmPassword, {
    message: "Passwords don't match",
    path: ['confirmPassword'],
});

type ProfileForm = z.infer<typeof profileSchema>;
type PasswordForm = z.infer<typeof passwordSchema>;

const Settings = () => {
    const { user } = useAppSelector(state => state.auth);
    const [activeTab, setActiveTab] = useState<'general' | 'password' | 'notifications' | 'privacy' | 'calendar'>('general');

    const tabs = [
        { id: 'general', label: 'General', icon: <LucideUser className="w-4 h-4" /> },
        { id: 'password', label: 'Password & Security', icon: <LucideLock className="w-4 h-4" /> },
        { id: 'notifications', label: 'Notifications', icon: <LucideBell className="w-4 h-4" /> },
        { id: 'privacy', label: 'Privacy', icon: <LucideShield className="w-4 h-4" /> },
        { id: 'calendar', label: 'Calendar', icon: <LucideCalendar className="w-4 h-4" /> },
    ];

    return (
        <div className="space-y-8 max-w-6xl mx-auto">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold">Settings</h1>
                <p className="text-muted-foreground mt-1 text-sm font-medium">
                    Manage your account settings and preferences
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar Tabs */}
                <div className="lg:col-span-1">
                    <div className="bg-card border rounded-[32px] p-2 space-y-1 sticky top-24">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id as any)}
                                className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all text-left ${activeTab === tab.id
                                        ? 'bg-primary text-white shadow-md'
                                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                                    }`}
                            >
                                {tab.icon}
                                <span className="text-sm font-bold">{tab.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content Area */}
                <div className="lg:col-span-3">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-card border rounded-[40px] p-8 shadow-sm"
                    >
                        {activeTab === 'general' && <GeneralSettings />}
                        {activeTab === 'password' && <PasswordSettings />}
                        {activeTab === 'notifications' && <NotificationSettings />}
                        {activeTab === 'privacy' && <PrivacySettings />}
                        {activeTab === 'calendar' && <CalendarSettings />}
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

// General Settings Tab
const GeneralSettings = () => {
    const { user } = useAppSelector(state => state.auth);
    const [profileImage, setProfileImage] = useState<string | null>(null);

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<ProfileForm>({
        resolver: zodResolver(profileSchema),
        defaultValues: {
            fullName: user?.fullName || user?.name || '',
            email: user?.email || '',
            phone: '',
            whatsapp: '',
            country: 'India',
            timezone: 'Asia/Kolkata',
        },
    });

    const onSubmit = async (data: ProfileForm) => {
        try {
            // TODO: API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            toast.success('Profile updated successfully!');
        } catch (error) {
            toast.error('Failed to update profile');
        }
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfileImage(reader.result as string);
                toast.success('Profile picture updated!');
            };
            reader.readAsDataURL(file);
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-2">General Information</h2>
                <p className="text-muted-foreground text-sm">Update your personal details</p>
            </div>

            {/* Profile Picture */}
            <div className="flex items-center gap-6">
                <div className="relative">
                    <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
                        {profileImage ? (
                            <img src={profileImage} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                            <LucideUser className="w-12 h-12 text-muted-foreground" />
                        )}
                    </div>
                    <label className="absolute bottom-0 right-0 w-8 h-8 bg-primary rounded-full flex items-center justify-center cursor-pointer hover:bg-primary/90 transition-colors shadow-lg">
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                        />
                        <LucideSave className="w-4 h-4 text-white" />
                    </label>
                </div>
                <div>
                    <p className="font-bold">Profile Picture</p>
                    <p className="text-xs text-muted-foreground mt-1">JPG, PNG or GIF. Max size 2MB.</p>
                </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-sm font-bold mb-2">Full Name</label>
                        <input
                            {...register('fullName')}
                            className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                        />
                        {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName.message}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-bold mb-2">Email Address</label>
                        <input
                            {...register('email')}
                            type="email"
                            className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                        />
                        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-bold mb-2">Phone Number</label>
                        <input
                            {...register('phone')}
                            type="tel"
                            className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                        />
                        {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-bold mb-2">WhatsApp Number</label>
                        <input
                            {...register('whatsapp')}
                            type="tel"
                            placeholder="Same as phone"
                            className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold mb-2">Country</label>
                        <select
                            {...register('country')}
                            className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                        >
                            <option value="India">India</option>
                            <option value="USA">United States</option>
                            <option value="UK">United Kingdom</option>
                            <option value="Canada">Canada</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-bold mb-2">Timezone</label>
                        <select
                            {...register('timezone')}
                            className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                        >
                            <option value="Asia/Kolkata">Asia/Kolkata (IST)</option>
                            <option value="America/New_York">America/New_York (EST)</option>
                            <option value="Europe/London">Europe/London (GMT)</option>
                        </select>
                    </div>
                </div>

                <div className="flex justify-end gap-3 pt-6 border-t">
                    <Button type="button" variant="outline" className="rounded-2xl px-6">
                        Cancel
                    </Button>
                    <Button type="submit" disabled={isSubmitting} className="rounded-2xl px-6">
                        {isSubmitting ? 'Saving...' : 'Save Changes'}
                    </Button>
                </div>
            </form>
        </div>
    );
};

// Password Settings Tab
const PasswordSettings = () => {
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const {
        register,
        handleSubmit,
        watch,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<PasswordForm>({
        resolver: zodResolver(passwordSchema),
    });

    const newPassword = watch('newPassword', '');

    const onSubmit = async (data: PasswordForm) => {
        try {
            // TODO: API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            toast.success('Password changed successfully!');
            reset();
        } catch (error) {
            toast.error('Failed to change password');
        }
    };

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-2">Password & Security</h2>
                <p className="text-muted-foreground text-sm">Update your password and security settings</p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                {/* Current Password */}
                <div>
                    <label className="block text-sm font-bold mb-2">Current Password</label>
                    <div className="relative">
                        <input
                            {...register('currentPassword')}
                            type={showCurrentPassword ? 'text' : 'password'}
                            className="w-full px-4 py-3 pr-12 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                        />
                        <button
                            type="button"
                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                        >
                            {showCurrentPassword ? <LucideEyeOff className="w-5 h-5" /> : <LucideEye className="w-5 h-5" />}
                        </button>
                    </div>
                    {errors.currentPassword && <p className="text-red-500 text-xs mt-1">{errors.currentPassword.message}</p>}
                </div>

                {/* New Password */}
                <div>
                    <label className="block text-sm font-bold mb-2">New Password</label>
                    <div className="relative">
                        <input
                            {...register('newPassword')}
                            type={showNewPassword ? 'text' : 'password'}
                            className="w-full px-4 py-3 pr-12 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                        />
                        <button
                            type="button"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                        >
                            {showNewPassword ? <LucideEyeOff className="w-5 h-5" /> : <LucideEye className="w-5 h-5" />}
                        </button>
                    </div>
                    {errors.newPassword && <p className="text-red-500 text-xs mt-1">{errors.newPassword.message}</p>}
                </div>

                {/* Confirm Password */}
                <div>
                    <label className="block text-sm font-bold mb-2">Confirm New Password</label>
                    <div className="relative">
                        <input
                            {...register('confirmPassword')}
                            type={showConfirmPassword ? 'text' : 'password'}
                            className="w-full px-4 py-3 pr-12 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                        >
                            {showConfirmPassword ? <LucideEyeOff className="w-5 h-5" /> : <LucideEye className="w-5 h-5" />}
                        </button>
                    </div>
                    {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword.message}</p>}
                </div>

                {/* Password Requirements */}
                {newPassword && (
                    <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 text-xs">
                        <p className="font-bold text-blue-900 mb-2">Password Requirements:</p>
                        <ul className="space-y-1 text-blue-800">
                            <li className="flex items-center gap-2">
                                {newPassword.length >= 8 ? (
                                    <LucideCheck className="w-3 h-3 text-green-600" />
                                ) : (
                                    <LucideX className="w-3 h-3 text-gray-400" />
                                )}
                                At least 8 characters
                            </li>
                            <li className="flex items-center gap-2">
                                {/[A-Z]/.test(newPassword) ? (
                                    <LucideCheck className="w-3 h-3 text-green-600" />
                                ) : (
                                    <LucideX className="w-3 h-3 text-gray-400" />
                                )}
                                One uppercase letter
                            </li>
                            <li className="flex items-center gap-2">
                                {/[a-z]/.test(newPassword) ? (
                                    <LucideCheck className="w-3 h-3 text-green-600" />
                                ) : (
                                    <LucideX className="w-3 h-3 text-gray-400" />
                                )}
                                One lowercase letter
                            </li>
                            <li className="flex items-center gap-2">
                                {/[0-9]/.test(newPassword) ? (
                                    <LucideCheck className="w-3 h-3 text-green-600" />
                                ) : (
                                    <LucideX className="w-3 h-3 text-gray-400" />
                                )}
                                One number
                            </li>
                        </ul>
                    </div>
                )}

                <div className="flex justify-end gap-3 pt-6 border-t">
                    <Button type="button" variant="outline" className="rounded-2xl px-6" onClick={() => reset()}>
                        Cancel
                    </Button>
                    <Button type="submit" disabled={isSubmitting} className="rounded-2xl px-6">
                        {isSubmitting ? 'Updating...' : 'Update Password'}
                    </Button>
                </div>
            </form>
        </div>
    );
};

// Notification Settings Tab
const NotificationSettings = () => {
    const [emailNotifications, setEmailNotifications] = useState({
        sessions: true,
        messages: true,
        payments: true,
        marketing: false,
    });

    const [whatsappNotifications, setWhatsappNotifications] = useState({
        sessions: true,
        messages: false,
        payments: true,
    });

    const handleSave = () => {
        toast.success('Notification preferences saved!');
    };

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-2">Notification Preferences</h2>
                <p className="text-muted-foreground text-sm">Choose how you want to be notified</p>
            </div>

            {/* Email Notifications */}
            <div>
                <h3 className="font-bold mb-4">Email Notifications</h3>
                <div className="space-y-4">
                    {Object.entries(emailNotifications).map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl">
                            <div>
                                <p className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                                <p className="text-xs text-muted-foreground">Get notified about {key}</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={value}
                                    onChange={(e) => setEmailNotifications({ ...emailNotifications, [key]: e.target.checked })}
                                    className="sr-only peer"
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                        </div>
                    ))}
                </div>
            </div>

            {/* WhatsApp Notifications */}
            <div>
                <h3 className="font-bold mb-4">WhatsApp Notifications</h3>
                <div className="space-y-4">
                    {Object.entries(whatsappNotifications).map(([key, value]) => (
                        <div key={key} className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl">
                            <div>
                                <p className="font-medium capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                                <p className="text-xs text-muted-foreground">Get WhatsApp alerts for {key}</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer">
                                <input
                                    type="checkbox"
                                    checked={value}
                                    onChange={(e) => setWhatsappNotifications({ ...whatsappNotifications, [key]: e.target.checked })}
                                    className="sr-only peer"
                                />
                                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                            </label>
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex justify-end gap-3 pt-6 border-t">
                <Button onClick={handleSave} className="rounded-2xl px-6">
                    Save Preferences
                </Button>
            </div>
        </div>
    );
};

// Privacy Settings Tab
const PrivacySettings = () => {
    const [settings, setSettings] = useState({
        profileVisibility: 'public',
        showEmail: false,
        allowMessages: 'everyone',
    });

    const handleSave = () => {
        toast.success('Privacy settings saved!');
    };

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-2">Privacy Settings</h2>
                <p className="text-muted-foreground text-sm">Control your privacy and data</p>
            </div>

            <div className="space-y-6">
                <div>
                    <label className="block text-sm font-bold mb-2">Profile Visibility</label>
                    <select
                        value={settings.profileVisibility}
                        onChange={(e) => setSettings({ ...settings, profileVisibility: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                    >
                        <option value="public">Public - Anyone can view</option>
                        <option value="private">Private - Only connections</option>
                    </select>
                </div>

                <div className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl">
                    <div>
                        <p className="font-medium">Show Email on Profile</p>
                        <p className="text-xs text-muted-foreground">Let others see your email address</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                        <input
                            type="checkbox"
                            checked={settings.showEmail}
                            onChange={(e) => setSettings({ ...settings, showEmail: e.target.checked })}
                            className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary/20 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                </div>

                <div>
                    <label className="block text-sm font-bold mb-2">Allow Messages From</label>
                    <select
                        value={settings.allowMessages}
                        onChange={(e) => setSettings({ ...settings, allowMessages: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all"
                    >
                        <option value="everyone">Everyone</option>
                        <option value="booked">Only booked students/tutors</option>
                        <option value="none">No one</option>
                    </select>
                </div>
            </div>

            <div className="flex justify-end gap-3 pt-6 border-t">
                <Button onClick={handleSave} className="rounded-2xl px-6">
                    Save Settings
                </Button>
            </div>

            {/* Danger Zone */}
            <div className="border-t pt-8">
                <h3 className="text-xl font-bold text-red-600 mb-4">Danger Zone</h3>
                <div className="bg-red-50 border border-red-200 rounded-2xl p-6">
                    <p className="font-bold mb-2">Delete Account</p>
                    <p className="text-sm text-muted-foreground mb-4">
                        Once you delete your account, there is no going back. Please be certain.
                    </p>
                    <Button variant="outline" className="rounded-2xl border-red-300 text-red-600 hover:bg-red-50">
                        <LucideTrash2 className="w-4 h-4 mr-2" /> Delete My Account
                    </Button>
                </div>
            </div>
        </div>
    );
};

// Calendar Settings Tab
const CalendarSettings = () => {
    const [connectedCalendars, setConnectedCalendars] = useState([
        { id: '1', provider: 'Google Calendar', email: 'user@gmail.com', status: 'Connected' },
    ]);

    const handleConnect = (provider: string) => {
        toast.success(`${provider} connection initiated!`);
    };

    const handleDisconnect = (id: string) => {
        setConnectedCalendars(connectedCalendars.filter(cal => cal.id !== id));
        toast.success('Calendar disconnected');
    };

    return (
        <div className="space-y-8">
            <div>
                <h2 className="text-2xl font-bold mb-2">Calendar Integration</h2>
                <p className="text-muted-foreground text-sm">Connect your calendars to sync sessions</p>
            </div>

            {/* Connected Calendars */}
            <div>
                <h3 className="font-bold mb-4">Connected Calendars</h3>
                {connectedCalendars.length > 0 ? (
                    <div className="space-y-3">
                        {connectedCalendars.map((calendar) => (
                            <div key={calendar.id} className="flex items-center justify-between p-4 bg-muted/30 rounded-2xl">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                                        <LucideCalendar className="w-5 h-5 text-primary" />
                                    </div>
                                    <div>
                                        <p className="font-bold">{calendar.provider}</p>
                                        <p className="text-xs text-muted-foreground">{calendar.email}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                                        {calendar.status}
                                    </span>
                                    <Button
                                        variant="outline"
                                        size="sm"
                                        onClick={() => handleDisconnect(calendar.id)}
                                        className="rounded-xl text-red-600 border-red-200 hover:bg-red-50"
                                    >
                                        Disconnect
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-muted-foreground text-sm">No calendars connected</p>
                )}
            </div>

            {/* Connect New Calendar */}
            <div>
                <h3 className="font-bold mb-4">Connect New Calendar</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Button
                        onClick={() => handleConnect('Google Calendar')}
                        variant="outline"
                        className="rounded-2xl py-6 justify-start"
                    >
                        <img
                            src="https://www.gstatic.com/images/branding/product/1x/calendar_2020q4_48dp.png"
                            className="w-6 h-6 mr-3"
                            alt="Google Calendar"
                        />
                        Connect Google Calendar
                    </Button>
                    <Button
                        onClick={() => handleConnect('Outlook Calendar')}
                        variant="outline"
                        className="rounded-2xl py-6 justify-start"
                    >
                        <LucideCalendar className="w-6 h-6 mr-3 text-blue-600" />
                        Connect Outlook Calendar
                    </Button>
                </div>
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 text-xs">
                <p className="font-bold text-blue-900 mb-2">ℹ️ About Calendar Sync</p>
                <ul className="space-y-1 text-blue-800">
                    <li>• Sessions are automatically added to your calendar</li>
                    <li>• Get reminders before sessions start</li>
                    <li>• Prevent double-booking</li>
                </ul>
            </div>
        </div>
    );
};

export default Settings;

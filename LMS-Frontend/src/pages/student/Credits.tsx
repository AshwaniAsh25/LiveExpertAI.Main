import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LucideWallet,
    LucidePlus,
    LucideMinus,
    LucideArrowUpRight,
    LucideArrowDownRight,
    LucideDownload,
    LucideFilter,
    LucideSearch,
    LucideCopy,
    LucideShare2,
    LucideGift,
    LucideX
} from 'lucide-react';
import { Button } from '@/components/common/Button';
import { toast } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';

// Mock transaction data
const mockTransactions = [
    { id: '1', type: 'earned', description: 'Referral Bonus - John Doe', amount: 50, date: '2026-01-02', balance: 1250 },
    { id: '2', type: 'spent', description: 'Session with Rahul Sharma', amount: -80, date: '2026-01-01', balance: 1200 },
    { id: '3', type: 'purchased', description: 'Credit Purchase via Razorpay', amount: 1000, date: '2025-12-30', balance: 1280 },
    { id: '4', type: 'refund', description: 'Session Cancellation Refund', amount: 80, date: '2025-12-28', balance: 280 },
    { id: '5', type: 'spent', description: 'Session with Priya Patel', amount: -60, date: '2025-12-25', balance: 200 },
];

const StudentCredits = () => {
    const navigate = useNavigate();
    const [showPurchaseModal, setShowPurchaseModal] = useState(false);
    const [showWithdrawModal, setShowWithdrawModal] = useState(false);
    const [filter, setFilter] = useState('all');

    // Mock credit balance
    const availableCredits = 1250;
    const reservedCredits = 160; // Credits reserved for upcoming sessions
    const totalEarned = 2500;
    const totalSpent = 1410;

    const filteredTransactions = mockTransactions.filter(t =>
        filter === 'all' || t.type === filter
    );

    return (
        <div className="space-y-8 max-w-6xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">My Credits</h1>
                    <p className="text-muted-foreground mt-1 text-sm font-medium">
                        Manage your credits and view transaction history
                    </p>
                </div>
                <div className="flex gap-3">
                    <Button
                        onClick={() => setShowWithdrawModal(true)}
                        variant="outline"
                        className="rounded-2xl px-6 py-6 font-bold"
                    >
                        <LucideMinus className="w-5 h-5 mr-2" /> Withdraw
                    </Button>
                    <Button
                        onClick={() => setShowPurchaseModal(true)}
                        className="rounded-2xl px-6 py-6 font-bold shadow-lg shadow-primary/20"
                    >
                        <LucidePlus className="w-5 h-5 mr-2" /> Add Credits
                    </Button>
                </div>
            </div>

            {/* Credit Balance Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Available Credits - Hero Card */}
                <div className="md:col-span-2 bg-gradient-to-br from-primary via-primary to-purple-600 text-white p-8 rounded-[40px] shadow-2xl shadow-primary/30 relative overflow-hidden">
                    <div className="relative z-10">
                        <p className="text-white/80 text-sm font-bold uppercase tracking-widest mb-2">
                            Available Balance
                        </p>
                        <h2 className="text-5xl font-black mb-6">{availableCredits.toLocaleString()}</h2>
                        <p className="text-white/90 text-sm mb-4">
                            ≈ ₹{(availableCredits * 0.10).toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                        </p>
                        <div className="flex items-center gap-2 text-xs font-bold bg-white/20 w-fit px-3 py-1 rounded-full backdrop-blur-md">
                            <LucideArrowUpRight className="w-3 h-3" /> Ready to use
                        </div>
                    </div>
                    <LucideWallet className="absolute -bottom-8 -right-8 w-48 h-48 text-white/10 rotate-12" />
                </div>

                {/* Reserved Credits */}
                <div className="bg-card border p-6 rounded-[32px] shadow-sm">
                    <p className="text-muted-foreground text-xs font-bold uppercase tracking-widest mb-2">
                        Reserved
                    </p>
                    <h3 className="text-3xl font-black mb-2">{reservedCredits}</h3>
                    <p className="text-xs text-muted-foreground">
                        For {2} upcoming sessions
                    </p>
                    <div className="mt-4 text-[10px] text-orange-600 bg-orange-50 px-2 py-1 rounded-lg w-fit font-bold">
                        Releases in 3-5 days
                    </div>
                </div>

                {/* Lifetime Stats */}
                <div className="bg-slate-900 text-white p-6 rounded-[32px] shadow-sm">
                    <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-4">
                        Lifetime Stats
                    </p>
                    <div className="space-y-3">
                        <div>
                            <p className="text-xs text-slate-400">Total Earned</p>
                            <p className="text-xl font-bold text-green-400">+{totalEarned}</p>
                        </div>
                        <div>
                            <p className="text-xs text-slate-400">Total Spent</p>
                            <p className="text-xl font-bold text-red-400">-{totalSpent}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Referral Section */}
            <ReferralCard />

            {/* Transaction History */}
            <div className="bg-card border rounded-[40px] p-8 shadow-sm">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                    <h3 className="text-xl font-bold">Transaction History</h3>

                    <div className="flex flex-wrap gap-4">
                        <div className="relative">
                            <LucideSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground w-4 h-4" />
                            <input
                                type="text"
                                placeholder="Search transactions..."
                                className="pl-10 pr-4 py-2 bg-muted/50 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 w-48"
                            />
                        </div>

                        <select
                            value={filter}
                            onChange={(e) => setFilter(e.target.value)}
                            className="px-4 py-2 bg-muted/50 border-none rounded-xl text-sm outline-none focus:ring-2 focus:ring-primary/20 font-medium"
                        >
                            <option value="all">All Transactions</option>
                            <option value="earned">Earned</option>
                            <option value="spent">Spent</option>
                            <option value="purchased">Purchased</option>
                            <option value="refund">Refunds</option>
                        </select>

                        <Button variant="outline" size="sm" className="rounded-xl font-bold">
                            <LucideDownload className="w-4 h-4 mr-2" /> Export
                        </Button>
                    </div>
                </div>

                {/* Transactions Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b">
                                <th className="pb-4 text-[10px] font-black uppercase text-muted-foreground tracking-widest px-4">
                                    Date
                                </th>
                                <th className="pb-4 text-[10px] font-black uppercase text-muted-foreground tracking-widest px-4">
                                    Description
                                </th>
                                <th className="pb-4 text-[10px] font-black uppercase text-muted-foreground tracking-widest px-4 text-center">
                                    Type
                                </th>
                                <th className="pb-4 text-[10px] font-black uppercase text-muted-foreground tracking-widest px-4 text-right">
                                    Amount
                                </th>
                                <th className="pb-4 text-[10px] font-black uppercase text-muted-foreground tracking-widest px-4 text-right">
                                    Balance
                                </th>
                            </tr>
                        </thead>
                        <tbody className="divide-y">
                            {filteredTransactions.map((transaction) => (
                                <TransactionRow key={transaction.id} transaction={transaction} />
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredTransactions.length === 0 && (
                    <div className="py-20 text-center">
                        <p className="text-muted-foreground">No transactions found</p>
                    </div>
                )}
            </div>

            {/* Modals */}
            <AnimatePresence>
                {showPurchaseModal && (
                    <PurchaseCreditsModal onClose={() => setShowPurchaseModal(false)} />
                )}
                {showWithdrawModal && (
                    <WithdrawCreditsModal
                        onClose={() => setShowWithdrawModal(false)}
                        availableCredits={availableCredits}
                    />
                )}
            </AnimatePresence>
        </div>
    );
};

// Transaction Row Component
const TransactionRow = ({ transaction }: { transaction: any }) => {
    const typeConfig = {
        earned: { color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-100', label: 'Earned' },
        spent: { color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-100', label: 'Spent' },
        purchased: { color: 'text-blue-600', bg: 'bg-blue-50', border: 'border-blue-100', label: 'Purchase' },
        refund: { color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-100', label: 'Refund' },
    };

    const config = typeConfig[transaction.type as keyof typeof typeConfig];

    return (
        <tr className="group hover:bg-muted/30 transition-colors">
            <td className="py-6 px-4">
                <p className="text-sm font-medium">{new Date(transaction.date).toLocaleDateString('en-IN', {
                    day: '2-digit',
                    month: 'short',
                    year: 'numeric'
                })}</p>
            </td>
            <td className="py-6 px-4">
                <p className="font-medium">{transaction.description}</p>
            </td>
            <td className="py-6 px-4 text-center">
                <span className={`inline-flex items-center gap-1.5 text-[10px] font-bold px-3 py-1 rounded-full ${config.bg} ${config.color} border ${config.border}`}>
                    {transaction.amount > 0 ? <LucideArrowUpRight className="w-3 h-3" /> : <LucideArrowDownRight className="w-3 h-3" />}
                    {config.label}
                </span>
            </td>
            <td className="py-6 px-4 text-right">
                <p className={`font-black text-lg ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {transaction.amount > 0 ? '+' : ''}{transaction.amount}
                </p>
            </td>
            <td className="py-6 px-4 text-right">
                <p className="font-bold text-muted-foreground">{transaction.balance}</p>
            </td>
        </tr>
    );
};

// Referral Card Component
const ReferralCard = () => {
    const referralCode = 'STUDENT2026';
    const totalReferrals = 5;
    const earnedFromReferrals = 250;

    const copyReferralCode = () => {
        navigator.clipboard.writeText(referralCode);
        toast.success('Referral code copied!');
    };

    return (
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-8 rounded-[40px] shadow-xl">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-3">
                        <LucideGift className="w-6 h-6" />
                        <h3 className="text-xl font-bold">Refer & Earn Credits</h3>
                    </div>
                    <p className="text-white/90 mb-4">
                        Share your referral code and earn 50 credits for each friend who signs up!
                    </p>

                    <div className="flex items-center gap-3 mb-4">
                        <div className="bg-white/20 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/30">
                            <p className="text-2xl font-black tracking-wider">{referralCode}</p>
                        </div>
                        <Button
                            onClick={copyReferralCode}
                            variant="secondary"
                            className="rounded-xl px-4 py-3"
                        >
                            <LucideCopy className="w-4 h-4" />
                        </Button>
                        <Button
                            variant="secondary"
                            className="rounded-xl px-4 py-3"
                        >
                            <LucideShare2 className="w-4 h-4" />
                        </Button>
                    </div>

                    <div className="flex gap-6 text-sm">
                        <div>
                            <p className="text-white/70">Total Referrals</p>
                            <p className="text-2xl font-bold">{totalReferrals}</p>
                        </div>
                        <div>
                            <p className="text-white/70">Credits Earned</p>
                            <p className="text-2xl font-bold">{earnedFromReferrals}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Purchase Credits Modal Component
const PurchaseCreditsModal = ({ onClose }: { onClose: () => void }) => {
    const [amount, setAmount] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);

    const credits = amount ? Math.floor(parseFloat(amount) / 0.10) : 0;

    const handlePurchase = async () => {
        if (!amount || parseFloat(amount) < 10) {
            toast.error('Minimum purchase amount is ₹10');
            return;
        }

        setIsProcessing(true);

        try {
            // TODO: Integrate actual Razorpay
            // const { data } = await api.post('/credits/purchase', { amount: parseFloat(amount) });

            // Simulate Razorpay integration
            await new Promise(resolve => setTimeout(resolve, 2000));

            toast.success(`Successfully added ${credits} credits!`);
            onClose();
        } catch (error) {
            toast.error('Payment failed. Please try again.');
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <>
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" onClick={onClose} />
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="fixed inset-0 flex items-center justify-center z-50 p-6"
            >
                <div className="bg-white rounded-[40px] p-10 max-w-md w-full shadow-2xl">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold">Add Credits</h2>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-muted rounded-full transition-colors"
                        >
                            <LucideX className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold mb-2">Enter Amount (₹)</label>
                            <input
                                type="number"
                                value={amount}
                                onChange={(e) => setAmount(e.target.value)}
                                placeholder="100"
                                min="10"
                                className="w-full px-4 py-4 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all text-lg font-bold"
                            />
                            <p className="text-xs text-muted-foreground mt-2">Minimum: ₹10</p>
                        </div>

                        {amount && (
                            <div className="bg-primary/5 border border-primary/20 rounded-2xl p-6">
                                <p className="text-sm text-muted-foreground mb-2">You will receive</p>
                                <p className="text-4xl font-black text-primary">{credits.toLocaleString()}</p>
                                <p className="text-sm font-bold text-muted-foreground mt-1">Credits</p>
                                <p className="text-xs text-muted-foreground mt-4">
                                    1 Credit = ₹0.10
                                </p>
                            </div>
                        )}

                        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 text-xs">
                            <p className="font-bold text-blue-900 mb-2">💳 Payment Info</p>
                            <ul className="space-y-1 text-blue-800">
                                <li>• Secure payment via Razorpay</li>
                                <li>• Instant credit addition</li>
                                <li>• All major cards accepted</li>
                            </ul>
                        </div>

                        <Button
                            onClick={handlePurchase}
                            disabled={!amount || parseFloat(amount) < 10 || isProcessing}
                            className="w-full py-6 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20"
                        >
                            {isProcessing ? (
                                <span className="flex items-center justify-center gap-2">
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Processing...
                                </span>
                            ) : (
                                `Proceed to Payment`
                            )}
                        </Button>
                    </div>
                </div>
            </motion.div>
        </>
    );
};

// Withdraw Credits Modal Component
const WithdrawCreditsModal = ({ onClose, availableCredits }: { onClose: () => void, availableCredits: number }) => {
    const [credits, setCredits] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);

    const amount = credits ? parseFloat(credits) * 0.10 : 0;
    const minimumWithdrawal = 1000; // 1000 credits minimum

    const handleWithdraw = async () => {
        if (!credits || parseFloat(credits) < minimumWithdrawal) {
            toast.error(`Minimum withdrawal is ${minimumWithdrawal} credits`);
            return;
        }

        if (parseFloat(credits) > availableCredits) {
            toast.error('Insufficient credits');
            return;
        }

        setIsProcessing(true);

        try {
            // TODO: API call
            await new Promise(resolve => setTimeout(resolve, 2000));

            toast.success('Withdrawal request submitted!');
            onClose();
        } catch (error) {
            toast.error('Failed to process withdrawal');
        } finally {
            setIsProcessing(false);
        }
    };

    return (
        <>
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40" onClick={onClose} />
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="fixed inset-0 flex items-center justify-center z-50 p-6"
            >
                <div className="bg-white rounded-[40px] p-10 max-w-md w-full shadow-2xl">
                    <div className="flex items-center justify-between mb-8">
                        <h2 className="text-2xl font-bold">Withdraw Credits</h2>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-muted rounded-full transition-colors"
                        >
                            <LucideX className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="space-y-6">
                        <div className="bg-muted/30 rounded-2xl p-4">
                            <p className="text-xs text-muted-foreground mb-1">Available Credits</p>
                            <p className="text-2xl font-black">{availableCredits.toLocaleString()}</p>
                        </div>

                        <div>
                            <label className="block text-sm font-bold mb-2">Credits to Withdraw</label>
                            <input
                                type="number"
                                value={credits}
                                onChange={(e) => setCredits(e.target.value)}
                                placeholder={minimumWithdrawal.toString()}
                                min={minimumWithdrawal}
                                max={availableCredits}
                                className="w-full px-4 py-4 rounded-2xl border-2 border-gray-200 outline-none focus:border-primary transition-all text-lg font-bold"
                            />
                            <p className="text-xs text-muted-foreground mt-2">
                                Minimum: {minimumWithdrawal} credits
                            </p>
                        </div>

                        {credits && (
                            <div className="bg-green-50 border border-green-100 rounded-2xl p-6">
                                <p className="text-sm text-muted-foreground mb-2">You will receive</p>
                                <p className="text-4xl font-black text-green-600">
                                    ₹{amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                </p>
                            </div>
                        )}

                        <div className="bg-orange-50 border border-orange-100 rounded-2xl p-4 text-xs">
                            <p className="font-bold text-orange-900 mb-2">⏱️ Processing Time</p>
                            <p className="text-orange-800">
                                Withdrawals are processed within 3-5 business days. Amount will be transferred to your registered bank account.
                            </p>
                        </div>

                        <Button
                            onClick={handleWithdraw}
                            disabled={!credits || parseFloat(credits) < minimumWithdrawal || isProcessing}
                            className="w-full py-6 rounded-2xl font-bold text-lg shadow-xl shadow-primary/20"
                        >
                            {isProcessing ? (
                                <span className="flex items-center justify-center gap-2">
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                    Processing...
                                </span>
                            ) : (
                                `Request Withdrawal`
                            )}
                        </Button>
                    </div>
                </div>
            </motion.div>
        </>
    );
};

export default StudentCredits;

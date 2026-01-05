import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LucideX, LucideCalendar, LucideClock, LucideCheckCircle2, LucideCreditCard, LucideArrowRight } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { format, addDays, startOfDay, isSameDay } from 'date-fns';
import { toast } from 'react-hot-toast';
import { api } from '../../utils/api'; // Import API client

import { useAuth } from '@/context/AuthContext';

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    tutor: {
        id: string;
        name: string;
        price: number;
        avatar: string;
    };
    subjectId: string;
}

const BookingModal = ({ isOpen, onClose, tutor, subjectId }: BookingModalProps) => {
    const { user } = useAuth() as any;
    const [step, setStep] = useState(1);
    const [selectedDate, setSelectedDate] = useState<Date>(startOfDay(new Date()));
    const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false); // To handle loading state

    const dates = Array.from({ length: 7 }, (_, i) => addDays(new Date(), i));
    const slots = ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM', '07:00 PM', '08:00 PM'];

    const handleNext = () => {
        if (step === 1 && !selectedSlot) {
            toast.error('Please select a time slot');
            return;
        }
        setStep(step + 1);
    };

    const handlePayment = async () => {
        if (!import.meta.env.VITE_RAZORPAY_KEY_ID && !window.Razorpay) {
            // Check if Razorpay is loaded (it should be via index.html)
            if (!window.Razorpay) {
                toast.error("Payment Gateway (Razorpay) failed to load.");
                return;
            }
        }

        setIsLoading(true);
        try {
            // 1. Create Order (Purchase Credits)
            // Note: Since we are booking a session, we need to ensure the user has enough credits.
            // Simplified Flow: User buys credits exactly equal to the session price, then books.

            // Create Order API
            const orderRes = await api.post('/credits/purchase', {
                amount: tutor.price
            });

            const { orderId, razorpayKey, amount, currency } = orderRes.data.data; // backend returns data inside data

            const options = {
                key: razorpayKey || import.meta.env.VITE_RAZORPAY_KEY_ID || "rzp_test_placeholder",
                amount: amount * 100, // Amount is in subunits (paise)
                currency: currency,
                name: "LiveExpert AI",
                description: `Booking Session with ${tutor.name}`,
                order_id: orderId, // This is the generic order ID created by backend integration
                handler: async function (response: any) {
                    try {
                        // 2. Verify Payment
                        setStep(3); // Show processing

                        await api.post('/credits/verify-purchase', {
                            razorpayOrderId: response.razorpay_order_id,
                            razorpayPaymentId: response.razorpay_payment_id,
                            razorpaySignature: response.razorpay_signature,
                            amount: tutor.price // Important: Pass amount so backend updates credits correctly
                        });

                        // 3. Request Session with Tutor
                        // Convert selectedDate and selectedSlot to DateTime
                        const scheduledAt = new Date(selectedDate);
                        const [timeStr, period] = selectedSlot!.split(' ');
                        const [hoursStr, minutesStr] = timeStr.split(':');
                        let hours = parseInt(hoursStr);
                        if (period === 'PM' && hours !== 12) hours += 12;
                        if (period === 'AM' && hours === 12) hours = 0;
                        scheduledAt.setHours(hours, parseInt(minutesStr), 0, 0);

                        // Request new session at the selected time
                        const sessionRes = await api.post('/sessions/request', {
                            tutorId: tutor.id,
                            subjectId: subjectId,
                            scheduledAt: scheduledAt.toISOString(),
                            duration: 60, // 60 minutes default
                            specialInstructions: `Requested via booking modal at ${selectedSlot}`
                        });

                        if (sessionRes.data.success) {
                            toast.success('Session booked successfully!');
                        } else {
                            throw new Error(sessionRes.data.message || 'Session request failed');
                        }

                        setStep(4); // Success
                    } catch (err: any) {
                        console.error("Payment/Booking Error", err);
                        toast.error(err.response?.data?.message || "Booking failed during processing.");
                        setStep(2); // Go back to payment
                    }
                },
                prefill: {
                    name: user?.fullName || `${user?.firstName} ${user?.lastName}` || "Student Name",
                    email: user?.email || "student@example.com",
                    contact: user?.phoneNumber || "9999999999"
                },
                theme: {
                    color: "#3399cc"
                }
            };

            const rzp1 = new window.Razorpay(options);
            rzp1.on('payment.failed', function (response: any) {
                toast.error(response.error.description || "Payment Failed");
                setIsLoading(false);
            });
            rzp1.open();

        } catch (err: any) {
            console.error("Initialization Error", err);
            toast.error(err.response?.data?.message || "Failed to initiate payment.");
        } finally {
            setIsLoading(false);
        }
    };

    const resetAndClose = () => {
        setStep(1);
        setSelectedSlot(null);
        onClose();
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* ... UI Code ... (Keeping mostly same structure, just updating button) */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={resetAndClose}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="bg-card w-full max-w-2xl rounded-[40px] shadow-2xl relative overflow-hidden flex flex-col max-h-[90vh]"
            >
                <div className="p-8 border-b flex items-center justify-between">
                    <div>
                        <h2 className="text-2xl font-bold">Book a Session</h2>
                        <p className="text-sm text-muted-foreground">Expert: <span className="text-foreground font-bold">{tutor.name}</span></p>
                    </div>
                    <button onClick={resetAndClose} className="p-2 hover:bg-muted rounded-full transition-colors">
                        <LucideX className="w-5 h-5" />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-8">
                    <AnimatePresence mode="wait">
                        {/* Step 1 & 2 Logic (Same as before) */}
                        {step === 1 && (
                            <motion.div
                                key="step1"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                {/* Date Selection */}
                                <div>
                                    <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4 block inline-flex items-center gap-2">
                                        <LucideCalendar className="w-4 h-4" /> Select Date
                                    </label>
                                    <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
                                        {dates.map((date) => {
                                            const isSelected = isSameDay(date, selectedDate);
                                            return (
                                                <button
                                                    key={date.toISOString()}
                                                    onClick={() => setSelectedDate(date)}
                                                    className={`flex flex-col items-center min-w-[70px] p-4 rounded-2xl border transition-all ${isSelected ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20 scale-105' : 'bg-muted/30 hover:border-muted-foreground/30'
                                                        }`}
                                                >
                                                    <span className="text-[10px] uppercase font-bold opacity-70">{format(date, 'EEE')}</span>
                                                    <span className="text-lg font-black">{format(date, 'dd')}</span>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Slot Selection */}
                                <div>
                                    <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4 block inline-flex items-center gap-2">
                                        <LucideClock className="w-4 h-4" /> Available Slots
                                    </label>
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                        {slots.map((slot) => (
                                            <button
                                                key={slot}
                                                onClick={() => setSelectedSlot(slot)}
                                                className={`py-3 rounded-xl border text-sm font-bold transition-all ${selectedSlot === slot ? 'bg-primary/10 border-primary text-primary' : 'bg-muted/30 hover:border-muted-foreground/30'
                                                    }`}
                                            >
                                                {slot}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <div className="bg-primary/5 border border-primary/20 rounded-3xl p-6">
                                    <h3 className="text-lg font-bold mb-4">Summary</h3>
                                    <div className="space-y-3">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground font-medium">Session Fee</span>
                                            <span className="font-bold">₹{tutor.price}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-muted-foreground font-medium">Service Fee (Platform)</span>
                                            <span className="font-bold text-green-600">FREE</span>
                                        </div>
                                        <div className="pt-3 border-t flex justify-between items-center text-lg">
                                            <span className="font-black">Total to pay</span>
                                            <span className="font-black text-primary">₹{tutor.price}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-4">
                                    <label className="text-sm font-bold uppercase tracking-widest text-muted-foreground block">Select Payment Method</label>
                                    <button className="w-full flex items-center justify-between p-4 bg-muted/30 border-2 border-primary rounded-2xl">
                                        <div className="flex items-center gap-3">
                                            <LucideCreditCard className="w-5 h-5 text-primary" />
                                            <span className="font-bold">UPI / Credit Card / Net Banking</span>
                                        </div>
                                        <LucideCheckCircle2 className="w-5 h-5 text-primary" />
                                    </button>
                                    <p className="text-xs text-muted-foreground">Secure payment via Razorpay</p>
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="py-12 flex flex-col items-center text-center"
                            >
                                <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-6" />
                                <h3 className="text-xl font-bold mb-2">Processing Payment...</h3>
                                <p className="text-muted-foreground text-sm">Please do not close this window while we secure your booking.</p>
                            </motion.div>
                        )}

                        {step === 4 && (
                            <motion.div
                                key="step4"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="py-12 flex flex-col items-center text-center"
                            >
                                <div className="w-20 h-20 bg-green-500 text-white rounded-full flex items-center justify-center mb-6 shadow-xl shadow-green-500/20">
                                    <LucideCheckCircle2 className="w-10 h-10" />
                                </div>
                                <h3 className="text-2xl font-black mb-2">Booking Confirmed!</h3>
                                <p className="text-muted-foreground text-sm max-w-xs mb-8">
                                    Your session has been scheduled successfully.
                                </p>
                                <Button onClick={resetAndClose} className="rounded-xl px-10 py-6">Close</Button>
                            </motion.div>
                        )}

                    </AnimatePresence>
                </div>

                {/* Footer Logic (Disabled while loading) */}
                {step < 3 && (
                    <div className="p-8 border-t bg-muted/10 flex gap-4">
                        {step > 1 && (
                            <Button variant="ghost" onClick={() => setStep(step - 1)} disabled={isLoading} className="font-bold">Back</Button>
                        )}
                        <Button
                            className="flex-1 rounded-2xl py-6 font-bold text-lg shadow-xl shadow-primary/20 group"
                            onClick={step === 1 ? handleNext : handlePayment}
                            disabled={isLoading}
                        >
                            {isLoading ? "Processing..." : (step === 1 ? (
                                <>Continue to Payment <LucideArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" /></>
                            ) : (
                                <>Pay ₹{tutor.price} Now</>
                            ))}
                        </Button>
                    </div>
                )}


            </motion.div>
        </div>
    );
};

export default BookingModal;

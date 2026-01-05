import React, { useState, useEffect } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { useNavigate, useLocation } from 'react-router-dom';

const PaymentPage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const selectedPlan = location.state?.plan;

    // Default to dynamic plan if available, else fallback to static course (to avoid breaking)
    const activeItem = selectedPlan ? {
        title: selectedPlan.title,
        instructor: 'Subscription Plan',
        thumbnail: 'https://via.placeholder.com/80x60/5624d0/ffffff?text=Plan',
        originalPrice: selectedPlan.originalPrice,
        currentPrice: selectedPlan.price,
        discount: Math.round(((selectedPlan.originalPrice - selectedPlan.price) / selectedPlan.originalPrice) * 100)
    } : {
        title: 'The Complete Full-Stack Web Development Bootcamp',
        instructor: 'John Doe',
        thumbnail: 'https://via.placeholder.com/80x60/5624d0/ffffff?text=Course',
        originalPrice: 3109,
        currentPrice: 900,
        discount: 71
    };

    const [formData, setFormData] = useState({
        country: 'India',
        state: '',
        paymentMethod: '', // No default selection - user must choose
        upiMethod: 'QR code', // QR code or UPI ID
        upiId: '',
        cardNumber: '',
        expiryDate: '',
        cvc: '',
        cardName: '',
        saveCard: false,
    });

    const [errors, setErrors] = useState({});
    const [paymentInitiated, setPaymentInitiated] = useState(false);
    const [paymentType, setPaymentType] = useState(null); // 'qr' or 'upiId'
    const [countdown, setCountdown] = useState(300); // 5 minutes in seconds
    const [paymentStatus, setPaymentStatus] = useState(null); // 'success' or 'failed'

    // Countries list
    const countries = [
        'India',
        'United States',
        'United Kingdom',
        'Canada',
        'Australia',
        'United Arab Emirates',
        'Saudi Arabia',
        'Singapore',
        'Malaysia',
        'Germany',
        'France',
        'Japan',
        'South Korea',
        'Brazil',
        'Mexico'
    ];

    // States/Provinces by country
    const statesByCountry = {
        'India': [
            'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
            'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
            'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
            'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
            'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
            'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Delhi', 'Jammu and Kashmir',
            'Ladakh', 'Puducherry', 'Andaman and Nicobar Islands', 'Chandigarh',
            'Dadra and Nagar Haveli and Daman and Diu', 'Lakshadweep'
        ],
        'United States': [
            'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado',
            'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho',
            'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana',
            'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi',
            'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey',
            'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma',
            'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
            'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
            'West Virginia', 'Wisconsin', 'Wyoming'
        ],
        'United Kingdom': [
            'England', 'Scotland', 'Wales', 'Northern Ireland'
        ],
        'Canada': [
            'Alberta', 'British Columbia', 'Manitoba', 'New Brunswick', 'Newfoundland and Labrador',
            'Northwest Territories', 'Nova Scotia', 'Nunavut', 'Ontario', 'Prince Edward Island',
            'Quebec', 'Saskatchewan', 'Yukon'
        ],
        'Australia': [
            'New South Wales', 'Victoria', 'Queensland', 'Western Australia', 'South Australia',
            'Tasmania', 'Northern Territory', 'Australian Capital Territory'
        ],
        'United Arab Emirates': [
            'Abu Dhabi', 'Dubai', 'Sharjah', 'Ajman', 'Umm Al Quwain', 'Ras Al Khaimah', 'Fujairah'
        ],
        'Saudi Arabia': [
            'Riyadh', 'Makkah', 'Madinah', 'Eastern Province', 'Al Qassim', 'Asir',
            'Tabuk', 'Hail', 'Northern Borders', 'Jazan', 'Najran', 'Al Bahah', 'Al Jawf'
        ],
        'Singapore': ['Singapore'],
        'Malaysia': [
            'Johor', 'Kedah', 'Kelantan', 'Kuala Lumpur', 'Labuan', 'Malacca',
            'Negeri Sembilan', 'Pahang', 'Penang', 'Perak', 'Perlis', 'Putrajaya',
            'Sabah', 'Sarawak', 'Selangor', 'Terengganu'
        ],
        'Germany': [
            'Baden-Württemberg', 'Bavaria', 'Berlin', 'Brandenburg', 'Bremen', 'Hamburg',
            'Hesse', 'Lower Saxony', 'Mecklenburg-Vorpommern', 'North Rhine-Westphalia',
            'Rhineland-Palatinate', 'Saarland', 'Saxony', 'Saxony-Anhalt', 'Schleswig-Holstein', 'Thuringia'
        ],
        'France': [
            'Île-de-France', 'Auvergne-Rhône-Alpes', 'Provence-Alpes-Côte d\'Azur', 'Nouvelle-Aquitaine',
            'Occitanie', 'Hauts-de-France', 'Grand Est', 'Pays de la Loire', 'Normandy', 'Brittany',
            'Bourgogne-Franche-Comté', 'Centre-Val de Loire', 'Corsica'
        ],
        'Japan': [
            'Hokkaido', 'Aomori', 'Iwate', 'Miyagi', 'Akita', 'Yamagata', 'Fukushima',
            'Ibaraki', 'Tochigi', 'Gunma', 'Saitama', 'Chiba', 'Tokyo', 'Kanagawa',
            'Niigata', 'Toyama', 'Ishikawa', 'Fukui', 'Yamanashi', 'Nagano', 'Gifu',
            'Shizuoka', 'Aichi', 'Mie', 'Shiga', 'Kyoto', 'Osaka', 'Hyogo', 'Nara', 'Wakayama',
            'Tottori', 'Shimane', 'Okayama', 'Hiroshima', 'Yamaguchi', 'Tokushima', 'Kagawa',
            'Ehime', 'Kochi', 'Fukuoka', 'Saga', 'Nagasaki', 'Kumamoto', 'Oita', 'Miyazaki',
            'Kagoshima', 'Okinawa'
        ],
        'South Korea': [
            'Seoul', 'Busan', 'Daegu', 'Incheon', 'Gwangju', 'Daejeon', 'Ulsan',
            'Sejong', 'Gyeonggi', 'Gangwon', 'Chungbuk', 'Chungnam', 'Jeonbuk',
            'Jeonnam', 'Gyeongbuk', 'Gyeongnam', 'Jeju'
        ],
        'Brazil': [
            'Acre', 'Alagoas', 'Amapá', 'Amazonas', 'Bahia', 'Ceará', 'Distrito Federal',
            'Espírito Santo', 'Goiás', 'Maranhão', 'Mato Grosso', 'Mato Grosso do Sul',
            'Minas Gerais', 'Pará', 'Paraíba', 'Paraná', 'Pernambuco', 'Piauí',
            'Rio de Janeiro', 'Rio Grande do Norte', 'Rio Grande do Sul', 'Rondônia',
            'Roraima', 'Santa Catarina', 'São Paulo', 'Sergipe', 'Tocantins'
        ],
        'Mexico': [
            'Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche', 'Chiapas',
            'Chihuahua', 'Coahuila', 'Colima', 'Durango', 'Guanajuato', 'Guerrero', 'Hidalgo',
            'Jalisco', 'México', 'Michoacán', 'Morelos', 'Nayarit', 'Nuevo León', 'Oaxaca',
            'Puebla', 'Querétaro', 'Quintana Roo', 'San Luis Potosí', 'Sinaloa', 'Sonora',
            'Tabasco', 'Tamaulipas', 'Tlaxcala', 'Veracruz', 'Yucatán', 'Zacatecas'
        ]
    };

    // Get states for selected country
    const getStatesForCountry = (country) => {
        return statesByCountry[country] || [];
    };


    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
            // Reset state when country changes
            ...(name === 'country' && { state: '' })
        }));

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handlePaymentMethodChange = (method) => {
        setFormData(prev => ({
            ...prev,
            paymentMethod: prev.paymentMethod === method ? '' : method
        }));
    };

    const handleUpiMethodChange = (method) => {
        setFormData(prev => ({
            ...prev,
            upiMethod: method,
            upiId: '' // Reset UPI ID when switching methods
        }));
    };

    const formatCardNumber = (value) => {
        const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        const matches = v.match(/\d{4,16}/g);
        const match = matches && matches[0] || '';
        const parts = [];
        for (let i = 0, len = match.length; i < len; i += 4) {
            parts.push(match.substring(i, i + 4));
        }
        if (parts.length) {
            return parts.join(' ');
        } else {
            return v;
        }
    };

    const formatExpiryDate = (value) => {
        const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
        if (v.length >= 2) {
            return v.substring(0, 2) + '/' + v.substring(2, 4);
        }
        return v;
    };

    const validateForm = () => {
        const newErrors = {};

        if (!formData.state) {
            newErrors.state = 'Please select a state';
        }

        if (!formData.paymentMethod) {
            newErrors.paymentMethod = 'Please select a payment method';
        }

        if (formData.paymentMethod === 'UPI' && formData.upiMethod === 'UPI ID' && !formData.upiId) {
            newErrors.upiId = 'Please enter your UPI ID';
        }

        if (formData.paymentMethod === 'Cards') {
            if (!formData.cardNumber || formData.cardNumber.replace(/\s/g, '').length < 13) {
                newErrors.cardNumber = 'Please enter a valid card number';
            }
            if (!formData.expiryDate || formData.expiryDate.length < 5) {
                newErrors.expiryDate = 'Please enter expiry date';
            }
            if (!formData.cvc || formData.cvc.length < 3) {
                newErrors.cvc = 'Please enter CVC';
            }
            if (!formData.cardName) {
                newErrors.cardName = 'Please enter name on card';
            }
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Countdown timer effect
    useEffect(() => {
        let interval = null;
        if (paymentInitiated && countdown > 0) {
            interval = setInterval(() => {
                setCountdown(countdown => {
                    if (countdown <= 1) {
                        clearInterval(interval);
                        return 0;
                    }
                    return countdown - 1;
                });
            }, 1000);
        } else if (countdown === 0) {
            clearInterval(interval);
        }
        return () => clearInterval(interval);
    }, [paymentInitiated, countdown]);

    // Format countdown to MM:SS
    const formatTime = (seconds) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    };

    // Generate UPI payment string (dummy data for now)
    const generateUPIPaymentString = () => {
        // UPI payment format: upi://pay?pa=<payeeVPA>&pn=<payeeName>&am=<amount>&cu=<currency>&tn=<transactionNote>
        const payeeVPA = 'liveexpert@paytm'; // Dummy VPA - will be replaced with backend data
        const payeeName = 'LiveExpert.ai';
        const amount = (activeItem.currentPrice * 1.18).toFixed(2); // Price + 18% GST
        const currency = 'INR';
        const transactionNote = `Payment for ${activeItem.title}`;

        return `upi://pay?pa=${payeeVPA}&pn=${encodeURIComponent(payeeName)}&am=${amount}&cu=${currency}&tn=${encodeURIComponent(transactionNote)}`;
    };

    const handleProceed = (e) => {
        e.preventDefault();
        if (validateForm()) {
            if (formData.paymentMethod === 'UPI') {
                if (formData.upiMethod === 'QR code') {
                    // Show QR code screen
                    setPaymentType('qr');
                    setPaymentInitiated(true);
                    setCountdown(300); // Reset to 5 minutes
                } else if (formData.upiMethod === 'UPI ID') {
                    // Show waiting for confirmation screen
                    setPaymentType('upiId');
                    setPaymentInitiated(true);
                    setCountdown(300); // Reset to 5 minutes
                    // In real implementation, send payment request to UPI app
                    console.log('Sending payment request to UPI ID:', formData.upiId);
                }
            } else {
                // Handle card payment
                console.log('Processing card payment with:', formData);
                alert('Redirecting to secure payment gateway...');
            }
        }
    };

    const handleBackToCheckout = () => {
        setPaymentInitiated(false);
        setPaymentType(null);
        setCountdown(300);
        setPaymentStatus(null);
    };

    // Simulate payment processing (for testing - replace with actual payment gateway integration)
    useEffect(() => {
        if (paymentInitiated && countdown > 0) {
            // Simulate payment after 10 seconds for testing
            // In production, this would be handled by payment gateway callbacks
            const paymentTimer = setTimeout(() => {
                // Simulate random success/failure for testing (90% success rate)
                const isSuccess = Math.random() > 0.1;
                setPaymentStatus(isSuccess ? 'success' : 'failed');
            }, 10000); // 10 seconds

            return () => clearTimeout(paymentTimer);
        }
    }, [paymentInitiated, countdown]);

    const handleClosePopup = () => {
        if (paymentStatus === 'success') {
            // Redirect to success page or reset form
            handleBackToCheckout();
            // In production, redirect to success page
            // window.location.href = '/payment-success';
        } else {
            // For failed payments, just close the popup
            setPaymentStatus(null);
        }
    };

    const subtotal = activeItem.currentPrice;
    const gst = Math.round(subtotal * 0.18);
    const totalPrice = subtotal + gst;
    const discountAmount = activeItem.originalPrice - activeItem.currentPrice;
    const courseCount = 1;

    // Calculate progress percentage for countdown
    const progressPercentage = ((300 - countdown) / 300) * 100;

    // If payment is initiated, show payment screen
    if (paymentInitiated) {
        if (paymentType === 'qr') {
            // QR Code Screen
            return (
                <div className="min-h-screen bg-gray-50 py-4 sm:py-8 px-4">
                    <div className="mx-auto" style={{ width: '100%', maxWidth: '90%' }}>
                        <div className="mx-auto" style={{ width: '75%', maxWidth: '1400px' }}>
                            <div className="bg-white rounded-lg shadow-sm p-8">
                                <div className="max-w-md mx-auto text-center space-y-6">
                                    {/* UPI Logo */}
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-center space-x-2">
                                            <span className="text-3xl font-bold text-gray-700">UPI</span>
                                            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                                                <path d="M9 5l7 7-7 7" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                <path d="M9 5l7 7-7 7" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" transform="translate(6, 0)" />
                                            </svg>
                                        </div>
                                        <p className="text-sm text-gray-500">UNIFIED PAYMENTS INTERFACE</p>
                                    </div>

                                    {/* Instruction */}
                                    <p className="text-lg text-gray-700 font-medium">
                                        Scan the QR code using your preferred UPI app to complete the payment
                                    </p>

                                    {/* QR Code */}
                                    <div className="flex justify-center p-4 bg-white border-2 border-gray-200 rounded-lg">
                                        <QRCodeCanvas
                                            value={generateUPIPaymentString()}
                                            size={256}
                                            level="H"
                                            includeMargin={true}
                                            bgColor={"#ffffff"}
                                        />
                                    </div>

                                    {/* Progress Bar */}
                                    <div className="space-y-2">
                                        <div className="w-full bg-gray-200 rounded-full h-1">
                                            <div
                                                className="bg-gray-600 h-1 rounded-full transition-all duration-1000"
                                                style={{ width: `${progressPercentage}%` }}
                                            ></div>
                                        </div>
                                        <p className="text-sm text-gray-700">
                                            You have {formatTime(countdown)} to pay
                                        </p>
                                    </div>

                                    {/* Back Button */}
                                    <button
                                        onClick={handleBackToCheckout}
                                        className="mt-4 text-purple-600 hover:text-purple-800 font-medium"
                                    >
                                        ← Back to checkout
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Payment Status Popup */}
                    {paymentStatus && (
                        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                            <div className="bg-white rounded-lg p-8 max-w-md mx-4 shadow-xl">
                                {paymentStatus === 'success' ? (
                                    <div className="text-center space-y-4">
                                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                                            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-900">Payment Successful!</h3>
                                        <p className="text-gray-600">Your payment has been processed successfully.</p>
                                        <button
                                            onClick={handleClosePopup}
                                            className="w-full bg-purple-600 hover:bg-purple-800 text-white font-bold py-3 px-4 rounded-md transition-colors"
                                        >
                                            Continue
                                        </button>
                                    </div>
                                ) : (
                                    <div className="text-center space-y-4">
                                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                                            <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-900">Payment Failed</h3>
                                        <p className="text-gray-600">Please try again. If the problem persists, contact support.</p>
                                        <button
                                            onClick={handleClosePopup}
                                            className="w-full bg-purple-600 hover:bg-purple-800 text-white font-bold py-3 px-4 rounded-md transition-colors"
                                        >
                                            Try Again
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            );
        } else if (paymentType === 'upiId') {
            // Waiting for Confirmation Screen
            return (
                <div className="min-h-screen bg-gray-50 py-4 sm:py-8 px-4">
                    <div className="mx-auto" style={{ width: '100%', maxWidth: '90%' }}>
                        <div className="mx-auto" style={{ width: '75%', maxWidth: '1400px' }}>
                            <div className="bg-white rounded-lg shadow-sm p-8">
                                <div className="max-w-md mx-auto text-center space-y-6">
                                    {/* UPI Logo */}
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-center space-x-2">
                                            <span className="text-3xl font-bold text-gray-700">UPI</span>
                                            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none">
                                                <path d="M9 5l7 7-7 7" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                <path d="M9 5l7 7-7 7" stroke="#f97316" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" transform="translate(6, 0)" />
                                            </svg>
                                        </div>
                                        <p className="text-sm text-gray-500">UNIFIED PAYMENTS INTERFACE</p>
                                    </div>

                                    {/* Instruction */}
                                    <p className="text-lg text-gray-700 font-medium">
                                        Open your UPI app to confirm the payment
                                    </p>

                                    {/* Waiting Indicator */}
                                    <div className="flex items-center justify-center space-x-3">
                                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-gray-700"></div>
                                        <p className="text-gray-700 font-medium">Waiting for confirmation</p>
                                    </div>

                                    {/* Separator */}
                                    <div className="w-16 h-1 bg-gray-900 mx-auto"></div>

                                    {/* Countdown Timer */}
                                    <p className="text-sm text-gray-700">
                                        You have {formatTime(countdown)} to pay
                                    </p>

                                    {/* Back Button */}
                                    <button
                                        onClick={handleBackToCheckout}
                                        className="mt-4 text-purple-600 hover:text-purple-800 font-medium"
                                    >
                                        ← Back to checkout
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Payment Status Popup */}
                    {paymentStatus && (
                        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                            <div className="bg-white rounded-lg p-8 max-w-md mx-4 shadow-xl">
                                {paymentStatus === 'success' ? (
                                    <div className="text-center space-y-4">
                                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                                            <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-900">Payment Successful!</h3>
                                        <p className="text-gray-600">Your payment has been processed successfully.</p>
                                        <button
                                            onClick={handleClosePopup}
                                            className="w-full bg-purple-600 hover:bg-purple-800 text-white font-bold py-3 px-4 rounded-md transition-colors"
                                        >
                                            Continue
                                        </button>
                                    </div>
                                ) : (
                                    <div className="text-center space-y-4">
                                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto">
                                            <svg className="w-10 h-10 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                            </svg>
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-900">Payment Failed</h3>
                                        <p className="text-gray-600">Please try again. If the problem persists, contact support.</p>
                                        <button
                                            onClick={handleClosePopup}
                                            className="w-full bg-purple-600 hover:bg-purple-800 text-white font-bold py-3 px-4 rounded-md transition-colors"
                                        >
                                            Try Again
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            );
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 py-4 sm:py-8 px-4">
            <div className="mx-auto" style={{ width: '100%', maxWidth: '90%' }}>
                <div className="mx-auto" style={{ width: '75%', maxWidth: '1400px' }}>
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
                        {/* Left Column - Checkout Details */}
                        <div className="lg:col-span-3">
                            <div className="bg-white rounded-lg shadow-sm p-4 sm:p-5 space-y-5">
                                {/* Checkout Header */}
                                <div className="flex items-center justify-between">
                                    <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Checkout</h1>
                                    <button
                                        onClick={() => navigate(-1)}
                                        className="text-sm text-blue-600 hover:underline"
                                    >
                                        Cancel
                                    </button>
                                </div>

                                {/* Billing Address Section */}
                                <div className="space-y-3">
                                    <h2 className="text-lg font-bold text-gray-900">Billing address</h2>

                                    {/* Country and State side by side */}
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Country
                                            </label>
                                            <div className="relative">
                                                <select
                                                    name="country"
                                                    value={formData.country}
                                                    onChange={handleInputChange}
                                                    className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-600 focus:border-purple-600 appearance-none bg-white text-sm"
                                                >
                                                    {countries.map(country => (
                                                        <option key={country} value={country}>{country}</option>
                                                    ))}
                                                </select>
                                                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2 pointer-events-none">
                                                    <svg className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                                    </svg>
                                                    <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                {formData.country === 'India' ? 'State / Union Territory' :
                                                    formData.country === 'United States' ? 'State' :
                                                        formData.country === 'Canada' ? 'Province / Territory' :
                                                            formData.country === 'United Kingdom' ? 'Country' :
                                                                formData.country === 'Australia' ? 'State / Territory' :
                                                                    formData.country === 'United Arab Emirates' ? 'Emirate' :
                                                                        formData.country === 'Saudi Arabia' ? 'Province' :
                                                                            formData.country === 'Singapore' ? 'Region' :
                                                                                formData.country === 'Malaysia' ? 'State' :
                                                                                    formData.country === 'Germany' ? 'State' :
                                                                                        formData.country === 'France' ? 'Region' :
                                                                                            formData.country === 'Japan' ? 'Prefecture' :
                                                                                                formData.country === 'South Korea' ? 'Province / City' :
                                                                                                    formData.country === 'Brazil' ? 'State' :
                                                                                                        formData.country === 'Mexico' ? 'State' : 'State / Province'}
                                            </label>
                                            <div className="relative">
                                                <select
                                                    name="state"
                                                    value={formData.state}
                                                    onChange={handleInputChange}
                                                    className={`w-full px-4 py-2.5 border rounded-md focus:ring-2 focus:ring-purple-600 focus:border-purple-600 appearance-none bg-white text-sm ${errors.state ? 'border-red-500' : 'border-gray-300'
                                                        }`}
                                                >
                                                    <option value="">Please select...</option>
                                                    {getStatesForCountry(formData.country).map(state => (
                                                        <option key={state} value={state}>{state}</option>
                                                    ))}
                                                </select>
                                                <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-3 h-3 sm:w-4 sm:h-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            </div>
                                            {errors.state && (
                                                <p className="mt-1 text-sm text-red-600">{errors.state}</p>
                                            )}
                                        </div>
                                    </div>

                                    <p className="text-xs text-gray-600">
                                        LiveExpert.ai is required by law to collect applicable transaction taxes for purchases made in certain tax jurisdictions.
                                    </p>
                                </div>

                                {/* Payment Method Section */}
                                <div className="space-y-3">
                                    <h2 className="text-base sm:text-lg font-bold text-gray-900">Payment method</h2>
                                    <div className="flex items-center space-x-2 text-sm text-gray-600">
                                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                        </svg>
                                        <span>Secure and encrypted</span>
                                    </div>

                                    <div className="space-y-2">
                                        {/* UPI Option */}
                                        <label className={`flex items-center p-2.5 sm:p-3 border-2 rounded-md cursor-pointer hover:bg-gray-50 transition-colors ${formData.paymentMethod === 'UPI' ? 'border-purple-600 bg-purple-50' : ''
                                            }`}>
                                            <input
                                                type="radio"
                                                name="paymentMethod"
                                                value="UPI"
                                                checked={formData.paymentMethod === 'UPI'}
                                                onChange={() => handlePaymentMethodChange('UPI')}
                                                className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 focus:ring-purple-600 border-gray-300"
                                            />
                                            <div className="ml-3 flex items-center space-x-3">
                                                <div className="w-7 h-7 sm:w-8 sm:h-8 bg-blue-100 rounded flex items-center justify-center">
                                                    <span className="text-blue-600 font-bold text-xs">UPI</span>
                                                </div>
                                                <span className="text-gray-900 font-medium text-sm sm:text-base">UPI</span>
                                            </div>
                                        </label>

                                        {/* UPI Sub-options - appears below UPI option */}
                                        {formData.paymentMethod === 'UPI' && (
                                            <div className="ml-8 mt-3 p-4 bg-white rounded-lg border border-gray-200 space-y-3">
                                                {/* UPI Breadcrumb Header */}
                                                <div className="flex items-center space-x-2">
                                                    {/* Grey circle with dot */}
                                                    <div className="w-5 h-5 rounded-full border-2 border-gray-400 flex items-center justify-center bg-white">
                                                        <div className="w-2 h-2 rounded-full bg-gray-500"></div>
                                                    </div>
                                                    {/* Blue UPI badge */}
                                                    <div className="bg-[#5624d0] px-3 py-1 rounded-md flex items-center">
                                                        <span className="text-white font-bold text-sm">UPI</span>
                                                    </div>
                                                    {/* Green arrow */}
                                                    <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                    </svg>
                                                    {/* UPI text */}
                                                    <span className="text-gray-700 font-medium text-sm">UPI</span>
                                                </div>

                                                <h3 className="text-base font-bold text-gray-900">How would you like to use UPI?</h3>

                                                {/* UPI Method Selection Buttons */}
                                                <div className="flex space-x-3">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleUpiMethodChange('QR code')}
                                                        className={`flex-1 py-4 px-6 rounded-md font-medium text-base transition-all ${formData.upiMethod === 'QR code'
                                                            ? 'bg-purple-600 border-2 border-purple-600 text-white shadow-md'
                                                            : 'bg-white border-2 border-gray-300 text-gray-900 shadow-sm hover:border-gray-400'
                                                            }`}
                                                    >
                                                        QR code
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleUpiMethodChange('UPI ID')}
                                                        className={`flex-1 py-4 px-6 rounded-md font-medium text-base transition-all ${formData.upiMethod === 'UPI ID'
                                                            ? 'bg-purple-600 border-2 border-purple-600 text-white shadow-md'
                                                            : 'bg-white border-2 border-gray-300 text-gray-900 shadow-sm hover:border-gray-400'
                                                            }`}
                                                    >
                                                        UPI ID
                                                    </button>
                                                </div>

                                                {/* QR Code Instructions - shown by default */}
                                                {formData.upiMethod === 'QR code' && (
                                                    <div className="space-y-2 text-sm text-gray-600 pt-2">
                                                        <p>After generating the QR code you can use your preferred UPI app to complete the payment.</p>
                                                        <p>Click the "Proceed" button to generate a QR code for UPI payment.</p>
                                                    </div>
                                                )}

                                                {/* UPI ID Input - shown when UPI ID is selected */}
                                                {formData.upiMethod === 'UPI ID' && (
                                                    <div className="space-y-3 pt-2">
                                                        <p className="text-sm text-gray-500">Enter your UPI ID</p>
                                                        <div>
                                                            <label className="block text-sm font-bold text-gray-700 mb-2">
                                                                UPI ID
                                                            </label>
                                                            <input
                                                                type="text"
                                                                name="upiId"
                                                                value={formData.upiId}
                                                                onChange={handleInputChange}
                                                                placeholder="yourname@upi"
                                                                className={`w-full px-4 py-3 border rounded-md focus:ring-2 focus:ring-purple-600 focus:border-purple-600 text-sm ${errors.upiId ? 'border-red-500' : 'border-gray-300'
                                                                    }`}
                                                            />
                                                            {errors.upiId && (
                                                                <p className="mt-1 text-sm text-red-600">{errors.upiId}</p>
                                                            )}
                                                        </div>
                                                        <p className="text-sm text-gray-600">
                                                            Enter your UPI ID / VPA and click "Proceed" to initiate the transaction.
                                                        </p>
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {/* Cards Option */}
                                        <label className={`flex items-center justify-between p-2.5 sm:p-3 border-2 rounded-md cursor-pointer hover:bg-gray-50 transition-colors ${formData.paymentMethod === 'Cards' ? 'border-purple-600 bg-purple-50' : ''
                                            }`}>
                                            <div className="flex items-center space-x-2 sm:space-x-3">
                                                <input
                                                    type="radio"
                                                    name="paymentMethod"
                                                    value="Cards"
                                                    checked={formData.paymentMethod === 'Cards'}
                                                    onChange={() => handlePaymentMethodChange('Cards')}
                                                    className="w-4 h-4 sm:w-5 sm:h-5 text-purple-600 focus:ring-purple-600 border-gray-300"
                                                />
                                                <svg className="w-6 h-6 sm:w-8 sm:h-8 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                                                    <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
                                                </svg>
                                                <span className="text-gray-900 font-medium text-sm sm:text-base">Cards</span>
                                            </div>
                                            <div className="flex items-center space-x-1.5 sm:space-x-2 flex-shrink-0 ml-4">
                                                {/* Visa Logo */}
                                                <div className="h-5 sm:h-6 w-12 sm:w-14 bg-white border border-gray-200 rounded flex items-center justify-center px-1">
                                                    <span className="text-[#1434CB] font-bold text-[10px] sm:text-xs">VISA</span>
                                                </div>

                                                {/* Mastercard Logo */}
                                                <div className="h-5 sm:h-6 w-5 sm:w-6 rounded-full bg-[#EB001B] flex items-center justify-center relative overflow-hidden">
                                                    <div className="absolute inset-0 bg-[#F79E1B] rounded-full transform translate-x-1/2"></div>
                                                    <div className="absolute inset-0 bg-[#EB001B] rounded-full transform -translate-x-1/2"></div>
                                                </div>

                                                {/* American Express Logo */}
                                                <div className="h-5 sm:h-6 w-8 sm:w-10 bg-[#006FCF] rounded flex items-center justify-center px-1">
                                                    <span className="text-white font-bold text-[8px] sm:text-[9px]">AMEX</span>
                                                </div>

                                                {/* RuPay Logo */}
                                                <div className="h-5 sm:h-6 w-10 sm:w-12 bg-[#0072FF] rounded flex items-center justify-center px-1">
                                                    <span className="text-white font-bold text-[8px] sm:text-[9px]">RuPay</span>
                                                </div>
                                            </div>
                                        </label>
                                    </div>

                                    <p className="text-sm text-gray-600">
                                        In order to complete your transaction, we will transfer you over to Adyen's secure servers.
                                    </p>
                                    {errors.paymentMethod && (
                                        <p className="text-sm text-red-600">{errors.paymentMethod}</p>
                                    )}

                                    {/* Cards Form */}
                                    {formData.paymentMethod === 'Cards' && (
                                        <div className="mt-3 p-4 bg-gray-50 rounded-lg space-y-3">
                                            {/* Cards Header */}
                                            <div className="flex items-center space-x-2">
                                                <div className="w-5 h-5 rounded-full border-2 border-gray-400 flex items-center justify-center">
                                                    <div className="w-2 h-2 rounded-full bg-gray-400"></div>
                                                </div>
                                                <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                                                    <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4z" />
                                                    <path fillRule="evenodd" d="M18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z" clipRule="evenodd" />
                                                </svg>
                                                <span className="text-gray-900 font-medium">Cards</span>
                                            </div>

                                            {/* Card Number */}
                                            <div>
                                                <label className="block text-sm font-bold text-gray-700 mb-2">
                                                    Card number
                                                </label>
                                                <div className="relative">
                                                    <input
                                                        type="text"
                                                        name="cardNumber"
                                                        value={formData.cardNumber}
                                                        onChange={(e) => {
                                                            const formatted = formatCardNumber(e.target.value);
                                                            setFormData(prev => ({ ...prev, cardNumber: formatted }));
                                                        }}
                                                        placeholder="1234 5678 9012 3456"
                                                        maxLength="19"
                                                        className={`w-full px-4 py-3 border rounded-md focus:ring-2 focus:ring-purple-600 focus:border-purple-600 text-sm ${errors.cardNumber ? 'border-red-500' : 'border-gray-300'
                                                            }`}
                                                    />
                                                    <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                                    </svg>
                                                </div>
                                                {errors.cardNumber && (
                                                    <p className="mt-1 text-sm text-red-600">{errors.cardNumber}</p>
                                                )}

                                                {/* Card Brand Logos */}
                                                <div className="flex items-center space-x-2 mt-2">
                                                    <div className="h-6 w-12 bg-white border border-gray-200 rounded flex items-center justify-center px-1">
                                                        <span className="text-[#1434CB] font-bold text-[10px]">VISA</span>
                                                    </div>
                                                    <div className="h-6 w-6 rounded-full bg-[#EB001B] flex items-center justify-center relative overflow-hidden">
                                                        <div className="absolute inset-0 bg-[#F79E1B] rounded-full transform translate-x-1/2"></div>
                                                        <div className="absolute inset-0 bg-[#EB001B] rounded-full transform -translate-x-1/2"></div>
                                                    </div>
                                                    <div className="h-6 w-8 bg-[#006FCF] rounded flex items-center justify-center px-1">
                                                        <span className="text-white font-bold text-[8px]">AMEX</span>
                                                    </div>
                                                    <div className="h-6 w-10 bg-[#0072FF] rounded flex items-center justify-center px-1">
                                                        <span className="text-white font-bold text-[8px]">RuPay</span>
                                                    </div>
                                                    <div className="h-6 w-8 bg-white border border-gray-200 rounded flex items-center justify-center px-1">
                                                        <span className="text-gray-700 font-bold text-[8px]">Diners</span>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Expiry Date and CVC */}
                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label className="block text-sm font-bold text-gray-700 mb-2">
                                                        Expiry date
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="expiryDate"
                                                        value={formData.expiryDate}
                                                        onChange={(e) => {
                                                            const formatted = formatExpiryDate(e.target.value);
                                                            setFormData(prev => ({ ...prev, expiryDate: formatted }));
                                                        }}
                                                        placeholder="MM/YY"
                                                        maxLength="5"
                                                        className={`w-full px-4 py-3 border rounded-md focus:ring-2 focus:ring-purple-600 focus:border-purple-600 text-sm ${errors.expiryDate ? 'border-red-500' : 'border-gray-300'
                                                            }`}
                                                    />
                                                    {errors.expiryDate && (
                                                        <p className="mt-1 text-sm text-red-600">{errors.expiryDate}</p>
                                                    )}
                                                </div>
                                                <div>
                                                    <label className="block text-sm font-bold text-gray-700 mb-2">
                                                        CVC / CVV
                                                    </label>
                                                    <input
                                                        type="text"
                                                        name="cvc"
                                                        value={formData.cvc}
                                                        onChange={(e) => {
                                                            const value = e.target.value.replace(/\D/g, '');
                                                            setFormData(prev => ({ ...prev, cvc: value }));
                                                        }}
                                                        placeholder="CVC"
                                                        maxLength="4"
                                                        className={`w-full px-4 py-3 border rounded-md focus:ring-2 focus:ring-purple-600 focus:border-purple-600 text-sm ${errors.cvc ? 'border-red-500' : 'border-gray-300'
                                                            }`}
                                                    />
                                                    {errors.cvc && (
                                                        <p className="mt-1 text-sm text-red-600">{errors.cvc}</p>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Name on Card */}
                                            <div>
                                                <label className="block text-sm font-bold text-gray-700 mb-2">
                                                    Name on card
                                                </label>
                                                <input
                                                    type="text"
                                                    name="cardName"
                                                    value={formData.cardName}
                                                    onChange={handleInputChange}
                                                    placeholder="Name on card"
                                                    className={`w-full px-4 py-3 border rounded-md focus:ring-2 focus:ring-purple-600 focus:border-purple-600 text-sm ${errors.cardName ? 'border-red-500' : 'border-gray-300'
                                                        }`}
                                                />
                                                {errors.cardName && (
                                                    <p className="mt-1 text-sm text-red-600">{errors.cardName}</p>
                                                )}
                                            </div>

                                            {/* Save Card Option */}
                                            <div className="flex items-center space-x-2">
                                                <input
                                                    type="checkbox"
                                                    name="saveCard"
                                                    checked={formData.saveCard}
                                                    onChange={handleInputChange}
                                                    className="w-4 h-4 text-purple-600 focus:ring-purple-600 border-gray-300 rounded"
                                                />
                                                <label className="text-sm text-gray-700">
                                                    Securely save this card for my later purchase
                                                </label>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* Order Details Section */}
                                <div className="space-y-4 border-t pt-6">
                                    <h2 className="text-lg font-bold text-gray-900">Order details ({courseCount} course)</h2>

                                    {/* Selected Course Display */}
                                    <div className="flex space-x-4">
                                        <div className="w-20 h-15 bg-indigo-50 border border-indigo-100 rounded flex flex-col items-center justify-center p-2">
                                            <span className="text-[10px] font-bold text-indigo-700 uppercase">
                                                {selectedPlan ? selectedPlan.duration : "Course"}
                                            </span>
                                            <span className="text-[12px] font-bold text-indigo-900">PLAN</span>
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="font-medium text-gray-900 mb-2">{activeItem.title}</h3>
                                            <div className="flex items-baseline space-x-2">
                                                <span className="text-lg font-bold text-gray-900">₹{activeItem.currentPrice}</span>
                                                <span className="text-sm text-gray-500 line-through">₹{activeItem.originalPrice}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Order Summary */}
                        <div className="lg:col-span-2">
                            <div className="space-y-6">
                                {/* Order Summary Card */}
                                <div className="bg-white rounded-lg shadow-sm p-6">
                                    <h2 className="text-lg font-bold text-gray-900 mb-4">Order summary</h2>

                                    <div className="space-y-3 mb-6">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">Original Price:</span>
                                            <span className="text-gray-900">₹{activeItem.originalPrice}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">Discounts ({activeItem.discount}% Off):</span>
                                            <span className="text-gray-900">-₹{discountAmount}</span>
                                        </div>
                                        <div className="flex justify-between text-sm font-medium">
                                            <span className="text-gray-700">Subtotal:</span>
                                            <span className="text-gray-900">₹{subtotal}</span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">GST (18%):</span>
                                            <span className="text-gray-900">₹{gst}</span>
                                        </div>
                                        <div className="border-t pt-3 flex justify-between">
                                            <span className="font-bold text-gray-900 text-lg">Total:</span>
                                            <span className="font-bold text-indigo-700 text-xl">₹{totalPrice}</span>
                                        </div>
                                    </div>

                                    <p className="text-xs text-gray-600 mb-6">
                                        By completing your purchase, you agree to these Terms of Use.
                                    </p>

                                    <button
                                        onClick={handleProceed}
                                        className="w-full bg-purple-600 hover:bg-purple-800 text-white font-bold py-3 px-4 rounded-md transition-colors flex items-center justify-center space-x-2"
                                    >
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                                        </svg>
                                        <span>Proceed</span>
                                    </button>
                                </div>

                                {/* 30-Day Money-Back Guarantee */}
                                <div className="bg-white rounded-lg shadow-sm p-6">
                                    <h3 className="text-lg font-bold text-gray-900 mb-2">30-Day Money-Back Guarantee</h3>
                                    <p className="text-sm text-gray-600">
                                        Not satisfied? Get a full refund within 30 days. Simple and straightforward!
                                    </p>
                                </div>

                                {/* Promotional Box */}
                                <div className="bg-white rounded-lg shadow-sm p-6 border-2 border-orange-200">
                                    <div className="flex items-center space-x-2 mb-2">
                                        <svg className="w-5 h-5 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" />
                                        </svg>
                                        <h3 className="text-lg font-bold text-gray-900">Tap into Success Now</h3>
                                    </div>
                                    <p className="text-sm text-gray-600">
                                        Join 100+ people in your country who've recently enrolled in this course within last 24 hours.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentPage;
import { format } from 'date-fns';

export const formatDate = (date: Date | string | number, formatStr: string = 'PP') => {
    return format(new Date(date), formatStr);
};

export const formatCurrency = (amount: number, currency: string = 'INR') => {
    return new Intl.NumberFormat('en-IN', {
        style: 'currency',
        currency,
    }).format(amount);
};

export const formatCredits = (credits: number) => {
    return credits.toFixed(2);
};

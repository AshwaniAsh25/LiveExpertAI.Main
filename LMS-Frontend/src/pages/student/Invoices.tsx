import React from 'react';
import { LucideFileText } from 'lucide-react';

const Invoices = () => {
    return (
        <div className="max-w-7xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold">Invoices</h1>
                <p className="text-muted-foreground text-sm mt-1">
                    View and download your invoices
                </p>
            </div>

            <div className="bg-card border rounded-[32px] p-20 text-center">
                <LucideFileText className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-2">No invoices yet</h3>
                <p className="text-sm text-muted-foreground max-w-sm mx-auto">
                    Your invoices will appear here once you make purchases
                </p>
            </div>
        </div>
    );
};

export default Invoices;

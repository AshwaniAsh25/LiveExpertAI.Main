import React from "react";

export default function AdminPlaceholder({ title }) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">{title}</h2>
            <p className="text-gray-500">This page is under development.</p>
        </div>
    );
}

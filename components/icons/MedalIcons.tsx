import React from 'react';

export const GoldMedalIcon: React.FC = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 2L18 2L17 7L7 7L6 2Z" fill="#2563EB"/>
    <path d="M7 7L6 11L12 9L18 11L17 7Z" fill="#1D4ED8"/>
    <circle cx="12" cy="16" r="6" fill="#FFD700" stroke="#B8860B" strokeWidth="1.5"/>
    <text x="12" y="16.5" textAnchor="middle" dominantBaseline="middle" fontSize="8" fontWeight="bold" fill="#A0522D">1</text>
  </svg>
);

export const SilverMedalIcon: React.FC = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 2L18 2L17 7L7 7L6 2Z" fill="#DC2626"/>
    <path d="M7 7L6 11L12 9L18 11L17 7Z" fill="#991B1B"/>
    <circle cx="12" cy="16" r="6" fill="#C0C0C0" stroke="#A9A9A9" strokeWidth="1.5"/>
    <text x="12" y="16.5" textAnchor="middle" dominantBaseline="middle" fontSize="8" fontWeight="bold" fill="#696969">2</text>
  </svg>
);

export const BronzeMedalIcon: React.FC = () => (
  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 2L18 2L17 7L7 7L6 2Z" fill="#16A34A"/>
    <path d="M7 7L6 11L12 9L18 11L17 7Z" fill="#14532D"/>
    <circle cx="12" cy="16" r="6" fill="#CD7F32" stroke="#8B4513" strokeWidth="1.5"/>
    <text x="12" y="16.5" textAnchor="middle" dominantBaseline="middle" fontSize="8" fontWeight="bold" fill="#5D2A02">3</text>
  </svg>
);
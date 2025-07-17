import React from 'react';

export default function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="h-8 w-8 rounded bg-primary flex items-center justify-center">
        <img src="/img/logo.png" alt="logo" className="h-8 w-8" />
      </div>
      <span className="font-semibold text-lg">FinMastery</span>
    </div>
  );
}

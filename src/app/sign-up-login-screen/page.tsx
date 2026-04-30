import React from 'react';
import AuthPanel from './components/AuthPanel';
import AuthBrandPanel from './components/AuthBrandPanel';

export default function SignUpLoginPage() {
  return (
    <div className="min-h-screen bg-zinc-950 flex">
      {/* Left brand panel — hidden on mobile */}
      <div className="hidden lg:flex lg:w-[52%] xl:w-[55%]">
        <AuthBrandPanel />
      </div>
      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center p-6 lg:p-10">
        <AuthPanel />
      </div>
    </div>
  );
}
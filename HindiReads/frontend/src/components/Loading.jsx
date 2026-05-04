import React from 'react';

const Loading = () => {
  return (
    <div className="flex h-screen items-center justify-center bg-paper dark:bg-slate-950">
      <div className="premium-panel flex items-center gap-4 px-6 py-5">
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-primary dark:border-slate-700 dark:border-t-blue-300"></div>
        <div>
          <p className="font-bold text-ink dark:text-white">Loading library</p>
          <p className="text-sm text-slate-500 dark:text-slate-400">Fresh shelves are opening...</p>
        </div>
      </div>
    </div>
  );
};

export default Loading;

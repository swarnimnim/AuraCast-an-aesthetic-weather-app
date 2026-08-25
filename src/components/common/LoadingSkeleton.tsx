import React from 'react';

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="w-full max-w-7xl mx-auto space-y-6 animate-pulse p-4">
      {/* Top Banner Skeleton */}
      <div className="h-48 md:h-64 rounded-3xl bg-[#1e1326]/60 backdrop-blur-md border border-pink-500/20 p-6 flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div className="space-y-3">
            <div className="h-8 w-48 bg-pink-500/15 rounded-xl"></div>
            <div className="h-4 w-32 bg-pink-500/10 rounded-lg"></div>
          </div>
          <div className="h-12 w-12 bg-pink-500/20 rounded-full"></div>
        </div>
        <div className="flex items-end justify-between">
          <div className="h-16 w-36 bg-pink-500/20 rounded-2xl"></div>
          <div className="h-6 w-28 bg-pink-500/15 rounded-full"></div>
        </div>
      </div>

      {/* Grid Skeletons */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-36 rounded-2xl bg-[#1e1326]/60 backdrop-blur-md border border-pink-500/20 p-4 space-y-3">
            <div className="flex justify-between items-center">
              <div className="h-4 w-20 bg-pink-500/15 rounded"></div>
              <div className="h-5 w-5 bg-pink-500/15 rounded-full"></div>
            </div>
            <div className="h-8 w-24 bg-pink-500/20 rounded-xl"></div>
            <div className="h-3 w-full bg-pink-500/10 rounded-full"></div>
          </div>
        ))}
      </div>

      {/* Forecast Chart Skeleton */}
      <div className="h-72 rounded-3xl bg-[#1e1326]/60 backdrop-blur-md border border-pink-500/20 p-6 space-y-4">
        <div className="h-6 w-40 bg-pink-500/20 rounded-lg"></div>
        <div className="h-48 w-full bg-pink-500/10 rounded-2xl"></div>
      </div>

      {/* 7-Day Forecast Grid Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 h-96 rounded-3xl bg-[#1e1326]/60 backdrop-blur-md border border-pink-500/20 p-6 space-y-4">
          <div className="h-6 w-36 bg-pink-500/20 rounded-lg"></div>
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((j) => (
              <div key={j} className="h-12 w-full bg-pink-500/10 rounded-2xl"></div>
            ))}
          </div>
        </div>
        <div className="h-96 rounded-3xl bg-[#1e1326]/60 backdrop-blur-md border border-pink-500/20 p-6 space-y-4">
          <div className="h-6 w-32 bg-pink-500/20 rounded-lg"></div>
          <div className="h-32 w-32 mx-auto bg-pink-500/15 rounded-full"></div>
          <div className="space-y-2">
            <div className="h-4 w-full bg-pink-500/10 rounded-full"></div>
            <div className="h-4 w-3/4 bg-pink-500/10 rounded-full"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

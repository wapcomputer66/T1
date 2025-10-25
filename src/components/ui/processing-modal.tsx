'use client';

import { Dialog, DialogContent } from '@/components/ui/dialog';
import { Loader2, CheckCircle2 } from 'lucide-react';

interface ProcessingModalProps {
  isOpen: boolean;
  message: string;
  subMessage?: string;
}

export default function ProcessingModal({ isOpen, message, subMessage }: ProcessingModalProps) {
  return (
    <Dialog open={isOpen}>
      <DialogContent className="max-w-sm border-0 shadow-2xl bg-gradient-to-br from-slate-50 to-white ml-0 mr-6 pl-0 pr-6">
        <div className="flex flex-col items-center justify-center py-6 sm:py-8 space-y-4 sm:space-y-6">
          {/* Animated Loader Container */}
          <div className="relative">
            {/* Outer rotating ring */}
            <div className="w-16 h-16 sm:w-20 sm:h-20 border-4 border-transparent border-t-emerald-500 border-r-teal-500 rounded-full animate-spin"></div>
            
            {/* Middle rotating ring (reverse) */}
            <div className="absolute top-1.5 sm:top-2 left-1.5 sm:left-2 w-12 h-12 sm:w-16 sm:h-16 border-4 border-transparent border-b-cyan-500 border-l-blue-500 rounded-full animate-spin" style={{ animationDirection: 'reverse' }}></div>
            
            {/* Inner pulsing circle */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-6 h-6 sm:w-8 sm:h-8 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full animate-pulse"></div>
            </div>
            
            {/* Center icon */}
            <div className="absolute inset-0 flex items-center justify-center">
              <Loader2 className="w-4 h-4 sm:w-6 sm:h-6 text-white animate-spin" />
            </div>
          </div>
          
          {/* Messages */}
          <div className="text-center space-y-2 sm:space-y-3 px-4">
            <h3 className="text-lg sm:text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              {message}
            </h3>
            {subMessage && (
              <p className="text-xs sm:text-sm text-gray-600 max-w-xs">
                {subMessage}
              </p>
            )}
          </div>
          
          {/* Progress Animation */}
          <div className="flex items-center space-x-2">
            <div className="flex space-x-1">
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 sm:w-3 sm:h-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
          
          {/* Decorative Elements */}
          <div className="absolute top-2 sm:top-4 left-2 sm:left-4 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <div className="absolute top-2 sm:top-4 right-2 sm:right-4 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-teal-500 rounded-full animate-pulse" style={{ animationDelay: '500ms' }}></div>
          <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-cyan-500 rounded-full animate-pulse" style={{ animationDelay: '1000ms' }}></div>
          <div className="absolute bottom-2 sm:bottom-4 right-2 sm:right-4 w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '1500ms' }}></div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
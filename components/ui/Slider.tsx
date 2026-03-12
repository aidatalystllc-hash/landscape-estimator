'use client';

import { type InputHTMLAttributes } from 'react';
import { twMerge } from 'tailwind-merge';

interface SliderProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: string;
  valueLabel?: string;
  min?: number;
  max?: number;
  step?: number;
}

export function Slider({ label, valueLabel, className, min = 0, max = 100, step = 1, ...props }: SliderProps) {
  return (
    <div className="w-full">
      {(label || valueLabel) && (
        <div className="flex justify-between items-center mb-2">
          {label && <label className="text-sm font-medium text-gray-700">{label}</label>}
          {valueLabel && <span className="text-sm font-semibold text-brand-green">{valueLabel}</span>}
        </div>
      )}
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        className={twMerge(
          'w-full h-2 rounded-lg appearance-none cursor-pointer',
          'bg-gray-200',
          '[&::-webkit-slider-thumb]:appearance-none',
          '[&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:h-5',
          '[&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-brand-green',
          '[&::-webkit-slider-thumb]:cursor-pointer [&::-webkit-slider-thumb]:shadow-md',
          '[&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:h-5',
          '[&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-brand-green',
          className
        )}
        {...props}
      />
      <div className="flex justify-between text-xs text-gray-400 mt-1">
        <span>{min.toLocaleString()}</span>
        <span>{max.toLocaleString()}</span>
      </div>
    </div>
  );
}

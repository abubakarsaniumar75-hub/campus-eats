import { useState } from 'react';

export default function FoodImage({ src, alt, className }) {
  const [error, setError] = useState(false);

  if (error) {
    return (
      <div className={`bg-emerald-100 flex items-center justify-center border-2 border-emerald-200 ${className}`}>
        <span className="text-emerald-800 font-bold text-lg text-center px-4">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setError(true)}
    />
  );
}
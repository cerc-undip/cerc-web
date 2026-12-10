"use client";

import { useState } from "react";

export function SafeAvatar({
  name,
  imageUrl,
  className = "h-16 w-16 border-border bg-muted text-muted-foreground",
}: {
  name: string;
  imageUrl?: string | null;
  className?: string;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`relative rounded-full overflow-hidden border-2 shadow-sm flex items-center justify-center ${className}`}
    >
      {imageUrl && !imgError ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={imageUrl}
          alt={name}
          className="w-full h-full object-cover"
          onError={() => setImgError(true)}
        />
      ) : (
        <span className="font-bold text-lg uppercase">
          {name.charAt(0)}
        </span>
      )}
    </div>
  );
}

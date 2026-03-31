'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';

interface LazyImageProps {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
}

export default function LazyImage({ 
  src, 
  alt, 
  width = 400, 
  height = 300,
  className = '' 
}: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0 }}
      animate={{ opacity: isLoaded ? 1 : 0.3 }}
      transition={{ duration: 0.5 }}
    >
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        onLoadingComplete={() => setIsLoaded(true)}
        quality={75}
        style={{ width: '100%', height: 'auto' }}
      />
    </motion.div>
  );
}

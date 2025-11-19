import React from 'react';

const Skeleton = ({ height = 24, width = '100%', className = '' }) => (
  <div
    className={`bg-slate-200 animate-pulse rounded-md mb-2 ${className}`}
    style={{ height, width }}
  />
);

export default Skeleton;

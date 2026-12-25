import React, { useMemo } from 'react';
import { ScopeContext } from '../lib/marks.js';

/** Makes the texts inside markable, and says where in the course they belong. */
export default function Scope({ lec, sec = '', children }) {
  const value = useMemo(() => ({ lec, sec }), [lec, sec]);
  return <ScopeContext.Provider value={value}>{children}</ScopeContext.Provider>;
}

'use client';

import React, { createContext, useContext, useMemo, useState } from 'react';

interface MentorBioGroupValue {
  openId: string | null;
  setOpenId: (id: string | null) => void;
}

const MentorBioGroupContext = createContext<MentorBioGroupValue | null>(null);

interface MentorBioGroupProps {
  children: React.ReactNode;
}

// Lets only one mentor bio be open at a time: opening one closes the rest.
const MentorBioGroup: React.FC<MentorBioGroupProps> = ({ children }) => {
  const [openId, setOpenId] = useState<string | null>(null);
  const value = useMemo(() => ({ openId, setOpenId }), [openId]);

  return (
    <MentorBioGroupContext.Provider value={value}>
      {children}
    </MentorBioGroupContext.Provider>
  );
};

export const useMentorBioGroup = (): MentorBioGroupValue => {
  const value = useContext(MentorBioGroupContext);
  if (!value) {
    throw new Error('MentorBio must be rendered inside a MentorBioGroup');
  }
  return value;
};

export default MentorBioGroup;

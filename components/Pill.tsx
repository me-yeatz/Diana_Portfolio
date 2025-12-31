
import React from 'react';

interface PillProps {
  label: string;
  href?: string;
  icon?: React.ReactNode;
}

const Pill: React.FC<PillProps> = ({ label, href, icon }) => {
  const content = (
    <div className="bg-orange-accent hover:opacity-90 transition-opacity text-black font-bold px-4 py-2 rounded-full inline-flex items-center gap-2 cursor-pointer text-sm md:text-base">
      {icon}
      {label}
    </div>
  );

  if (href) {
    return <a href={href} target="_blank" rel="noopener noreferrer">{content}</a>;
  }
  return content;
};

export default Pill;

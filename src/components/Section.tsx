import React from 'react';

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  id?: string;
}

export const Section: React.FC<SectionProps> = ({
  children,
  className = '',
  containerClassName = '',
  id,
}) => {
  return (
    <section id={id} className={`py-20 md:py-28 px-5 sm:px-6 lg:px-8 ${className}`}>
      <div className={`mx-auto max-w-7xl ${containerClassName}`}>{children}</div>
    </section>
  );
};
import React from 'react';

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, subtitle }) => {
  return (
    <div className="mb-16">
      <h2 className="font-serif text-4xl md:text-5xl font-light text-primary-900 mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-neutral-500 text-lg font-light max-w-2xl tracking-wide border-l-2 border-secondary-500 pl-4">
            {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionTitle;
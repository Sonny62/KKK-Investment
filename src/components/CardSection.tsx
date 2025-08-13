import React from 'react';
import Image from 'next/image';

interface InvestmentCardProps {
  imageSrc?: string; // Optional image source
  title: string;     // Required title
  amount?: string;   // Optional amount
  label?: string;    // Optional label
  children?: React.ReactNode; // Optional children for nested content
}

function InvestmentCard({ imageSrc, title, amount, label, children }: InvestmentCardProps) {
  return (
    <div className="bg-white rounded-3xl shadow p-8 flex flex-col items-start gap-4">
      {imageSrc && (
        <Image
          src={imageSrc}
          alt={title} // Use title as a meaningful alt text for accessibility
          width={56}  // 14 * 4 (Tailwind uses rem, 1rem = 4px by default)
          height={56} // 14 * 4
          className="rounded-full object-cover mb-2"
        />
      )}
      <h3 className="font-semibold text-lg mb-1">{title}</h3>
      {amount && <div className="text-3xl font-bold mb-1">{amount}</div>}
      {label && (
        <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium">
          {label}
        </span>
      )}
      {children}
    </div>
  );
}

export default function CardSection() {
  return (
    <section className="py-12 px-4 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
      <InvestmentCard
        imageSrc="/images/child-profile.jpg"
        title="Secure your child's future."
        amount="$299K"
        label="Age 25 2044"
      >
        <p className="text-gray-500 text-sm">
          Invest early, grow smart, and build a confident future for your child.
        </p>
      </InvestmentCard>
      <InvestmentCard
        title="Seed funding for your startup"
        amount="$299K"
        label="FLEXIBLE"
      />
      <InvestmentCard
        title="Keep track of growth"
        label="FULL CONTROL"
      >
        <button className="bg-blue-100 text-blue-600 px-4 py-2 rounded-full mt-4">
          Start investing today
        </button>
      </InvestmentCard>
    </section>
  );
}
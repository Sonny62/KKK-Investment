import { Card, CardHeader, CardContent } from '../components/ui/card';
import Image from 'next/image';
import { User } from 'lucide-react'; // Import Lucide User icon as a fallback

interface InvestmentCardProps {
  imageSrc?: string;
  title: string;
  amount?: string;
  label?: string;
  children?: React.ReactNode;
}

export default function InvestmentCard({ imageSrc, title, amount, label, children }: InvestmentCardProps) {
  return (
    <Card className="w-full max-w-sm mx-auto text-center">
      <CardHeader>
        {imageSrc ? (
          <Image src={imageSrc} alt={title} width={56} height={56} className="rounded-full mx-auto object-cover" />
        ) : (
          <User size={56} className="text-gray-400 mx-auto" /> // Fallback icon if no image
        )}
        {label && <span className="text-sm text-blue-600">{label}</span>}
      </CardHeader>
      <CardContent>
        <h3 className="text-lg font-semibold">{title}</h3>
        {amount && <p className="text-2xl font-bold">${amount}</p>}
        {children}
      </CardContent>
    </Card>
  );
}
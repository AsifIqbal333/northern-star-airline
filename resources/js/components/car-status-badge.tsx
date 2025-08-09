import { Badge } from '@/components/ui/badge';
import { CarStatus } from '@/types';

type Props = {
    status: CarStatus;
};

const statusColorMap: Record<CarStatus, 'default' | 'secondary' | 'destructive' | 'outline' | null> = {
    available: 'default',
    unavailable: 'secondary',
    maintenance: 'destructive',
    rented: 'outline',
};

export const CarStatusBadge = ({ status }: Props) => {
    return (
        <Badge variant={statusColorMap[status] ?? 'default'} className="capitalize">
            {status}
        </Badge>
    );
};

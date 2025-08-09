import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { User } from '@/types';
import { Link } from '@inertiajs/react';

export default function UserProgressCard({ user, btnText, btnLink }: { user: User; btnText?: string; btnLink?: string }) {
    return (
        <Card className="bg-theme w-full overflow-hidden border-0 p-0">
            <CardContent className="p-0">
                <div className="flex flex-row items-center justify-between text-white">
                    <div className="flex-1 p-6">
                        <h2 className="mb-1 text-xl font-bold">Hi {user.name},</h2>
                        <p className="text-theme-gray-light mb-4 text-sm">
                            You're making great progress this month! Let's keep it going. Check your actions below.
                        </p>
                        {btnText && (
                            <Link href={btnLink!}>
                                <Button variant="outline-theme" className="">
                                    {btnText}
                                </Button>
                            </Link>
                        )}
                    </div>

                    <div className="hidden w-auto flex-shrink-0 self-end md:block">
                        <img
                            src="/images/7fde85e1cb15165a959449d8180dc2bcd2a78de5.png"
                            alt="Cheerful woman with thumbs up"
                            className="h-48 w-full object-contain md:h-auto md:w-32 lg:w-40"
                        />
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}

import ErrorList from '@/components/error-list';
import ImageUploader from '@/components/image-uploader';
import InputError from '@/components/input-error';
import SuccessDialog from '@/components/success-dialog';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useCarRental } from '@/contexts/car-context';
import { cn, formatDateTime } from '@/lib/utils';
import { router, useForm } from '@inertiajs/react';
import { trans } from 'laravel-translator';
import { FormEventHandler, useState } from 'react';

type RentalRequestForm = {
    car_id: string | null;
    full_name: string;
    email: string;
    phone: string;
    identity_number: string;
    driving_license: string;
    driving_license_expiry: string;
    address?: string;
    pick_up: string;
    drop_off: string;
    pick_up_time: string;
    drop_off_time: string;
    rental_purpose: string;
    need_driver: boolean;
    driver_language: string;
    identity_image: File | null;
    driving_license_image: File | null;
    avatar: File | null;
    feul_return_policy: string;
    feul_cost_responsible: string;
    extra_charges: boolean;
    info_correct: boolean;
};

export default function RentalCarRequestForm({ className }: { className?: string }) {
    const [open, setOpen] = useState(false);
    const { carRental, carRentalQuery } = useCarRental();

    const { data, setData, post, errors, processing, reset } = useForm<Required<RentalRequestForm>>({
        car_id: carRental ? carRental.uuid : null,
        full_name: '',
        email: '',
        phone: '',
        identity_number: '',
        driving_license: '',
        driving_license_expiry: '',
        address: '',
        pick_up: carRentalQuery.pickUp,
        drop_off: carRentalQuery.dropOff,
        pick_up_time: formatDateTime(new Date(carRentalQuery.pickUpDate!)),
        drop_off_time: formatDateTime(new Date(carRentalQuery.dropOffDate!)),
        rental_purpose: '',
        need_driver: false,
        driver_language: '',
        identity_image: null,
        driving_license_image: null,
        avatar: null,
        feul_return_policy: '',
        feul_cost_responsible: '',
        extra_charges: false,
        info_correct: false,
    });

    const submit: FormEventHandler = (e) => {
        e.preventDefault();

        post(route('booking.car-rentals.store'), {
            preserveScroll: true,
            forceFormData: true,
            onSuccess: () => {
                reset();
                setOpen(true);
            },
        });
    };

    return (
        <div className={cn('border-theme rounded-lg border p-5', className)}>
            <div className="mt-2 border-b">
                <ErrorList errors={errors} />
                <form onSubmit={submit} className="space-y-6">
                    <div className="border-b pb-5">
                        <h3 className="text-base font-medium">1: {trans('website.personalInformation')}</h3>
                        <div className="mt-5 space-y-4">
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                <div className="grid w-full gap-2">
                                    <Label htmlFor="full_name">{trans('website.fullName')}</Label>
                                    <Input
                                        placeholder={trans('website.fullName')}
                                        value={data.full_name}
                                        onChange={(e) => setData('full_name', e.target.value)}
                                        required
                                        className="w-full"
                                    />
                                    <InputError className="mt-2" message={errors.full_name} />
                                </div>

                                <div className="grid w-full gap-2">
                                    <Label htmlFor="email">{trans('website.emailAddress')}</Label>
                                    <Input
                                        type="email"
                                        placeholder={trans('website.emailAddress')}
                                        value={data.email}
                                        onChange={(e) => setData('email', e.target.value)}
                                        required
                                        className="w-full"
                                    />
                                    <InputError className="mt-2" message={errors.email} />
                                </div>

                                <div className="grid w-full gap-2">
                                    <Label htmlFor="phone">{trans('website.phoneNumber')}</Label>
                                    <Input
                                        type="tel"
                                        placeholder={trans('website.phoneNumber')}
                                        value={data.phone}
                                        onChange={(e) => setData('phone', e.target.value)}
                                        required
                                        className="w-full"
                                    />
                                    <InputError className="mt-2" message={errors.phone} />
                                </div>

                                <div className="grid w-full gap-2">
                                    <Label htmlFor="identity_number">{trans('website.nationalIDPassport')}</Label>
                                    <Input
                                        placeholder={trans('website.nationalIDPassport')}
                                        value={data.identity_number}
                                        onChange={(e) => setData('identity_number', e.target.value)}
                                        required
                                        className="w-full"
                                    />
                                    <InputError className="mt-2" message={errors.identity_number} />
                                </div>

                                <div className="grid w-full gap-2">
                                    <Label htmlFor="driving_license">{trans('website.drivingLicenseNumber')}</Label>
                                    <Input
                                        placeholder={trans('website.drivingLicenseNumber')}
                                        value={data.driving_license}
                                        onChange={(e) => setData('driving_license', e.target.value)}
                                        required
                                        className="w-full"
                                    />
                                    <InputError className="mt-2" message={errors.driving_license} />
                                </div>

                                <div className="grid w-full gap-2">
                                    <Label htmlFor="driving_license_expiry">{trans('website.drivingLicenseExpiryDate')}</Label>
                                    <Input
                                        type="date"
                                        placeholder={trans('website.drivingLicenseExpiryDate')}
                                        value={data.driving_license_expiry}
                                        onChange={(e) => setData('driving_license_expiry', e.target.value)}
                                        required
                                        className="w-full"
                                    />
                                    <InputError className="mt-2" message={errors.driving_license_expiry} />
                                </div>

                                <div className="grid w-full gap-2">
                                    <Label htmlFor="address">{trans('website.address')}</Label>
                                    <Input
                                        placeholder={trans('website.address')}
                                        value={data.address}
                                        onChange={(e) => setData('address', e.target.value)}
                                        required
                                        className="w-full"
                                    />
                                    <InputError className="mt-2" message={errors.address} />
                                </div>

                                <div className="grid w-full gap-2">
                                    <Label htmlFor="puprose">{trans('website.purposeOfRental')}</Label>
                                    <Input
                                        placeholder={trans('website.purposeOfRentalExample')}
                                        value={data.rental_purpose}
                                        onChange={(e) => setData('rental_purpose', e.target.value)}
                                        required
                                        className="w-full"
                                    />
                                    <InputError className="mt-2" message={errors.rental_purpose} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="border-b pb-5">
                        <h3 className="text-base font-medium">2: {trans('website.pickUpReturn')}</h3>
                        <div className="mt-5 space-y-4">
                            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                <div className="grid w-full gap-2">
                                    <Label htmlFor="pick_up_location">{trans('website.pickUpLocation')}</Label>
                                    <Input
                                        placeholder={trans('website.pickUpLocation')}
                                        value={data.pick_up}
                                        onChange={(e) => setData('pick_up', e.target.value)}
                                        required
                                        className="w-full"
                                    />
                                    <InputError className="mt-2" message={errors.pick_up} />
                                </div>

                                <div className="grid w-full gap-2">
                                    <Label htmlFor="dropoff">{trans('website.returnDropOff')}</Label>
                                    <Input
                                        placeholder={trans('website.returnDropOff')}
                                        value={data.drop_off}
                                        onChange={(e) => setData('drop_off', e.target.value)}
                                        required
                                        className="w-full"
                                    />
                                    <InputError className="mt-2" message={errors.drop_off} />
                                </div>

                                <div className="grid w-full gap-2">
                                    <Label htmlFor="pickup_date">{trans('website.pickUpTime')}</Label>
                                    <Input
                                        type="datetime-local"
                                        placeholder={trans('website.pickUpTime')}
                                        value={data.pick_up_time}
                                        onChange={(e) => setData('pick_up_time', e.target.value)}
                                        required
                                        className="w-full"
                                    />
                                    <InputError className="mt-2" message={errors.pick_up_time} />
                                </div>

                                <div className="grid w-full gap-2">
                                    <Label htmlFor="dropoff_time">{trans('website.dropOffTime')}</Label>
                                    <Input
                                        type="datetime-local"
                                        placeholder={trans('website.dropOffTime')}
                                        value={data.drop_off_time}
                                        onChange={(e) => setData('drop_off_time', e.target.value)}
                                        required
                                        className="w-full"
                                    />
                                    <InputError className="mt-2" message={errors.drop_off_time} />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="border-b pb-5">
                        <h3 className="text-base font-medium">3: {trans('website.driverOption')}</h3>
                        <div className="mt-5 space-y-4">
                            <div className="grid w-full gap-2">
                                <Label htmlFor="pickup_date">{trans('website.doYouNeedDriver')}</Label>
                                <RadioGroup
                                    defaultValue={data.need_driver ? 'yes' : 'no'}
                                    onValueChange={(value) => setData('need_driver', value === 'yes')}
                                >
                                    <div className="flex items-center gap-3">
                                        <RadioGroupItem value="yes" id="yes" />
                                        <Label htmlFor="yes">{trans('website.yes')}</Label>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <RadioGroupItem value="no" id="no" />
                                        <Label htmlFor="no">{trans('website.no')}</Label>
                                    </div>
                                </RadioGroup>
                            </div>
                            {data.need_driver && (
                                <div className="grid w-full gap-2">
                                    <Label htmlFor="driver_language">{trans('website.languagePreference')}</Label>
                                    <Input
                                        placeholder={trans('website.languagePreferenceDriver')}
                                        value={data.driver_language}
                                        onChange={(e) => setData('driver_language', e.target.value)}
                                        className="w-full"
                                    />
                                    <InputError className="mt-2" message={errors.driver_language} />
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="border-b pb-5">
                        <h3 className="text-base font-medium">4: {trans('website.fuelPolicy')}</h3>
                        <div className="mt-5 space-y-4">
                            <div className="grid w-full gap-2">
                                <Label htmlFor="feul_return_policy">{trans('website.fuelPolicyReturn')}</Label>
                                <RadioGroup defaultValue={data.feul_return_policy} onValueChange={(value) => setData('feul_return_policy', value)}>
                                    <div className="flex items-center gap-3">
                                        <RadioGroupItem value="Full Tank" id="fullTank" />
                                        <Label htmlFor="fullTank">{trans('website.fullTank')}</Label>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <RadioGroupItem value="Same as pickup" id="sameAsPickup" />
                                        <Label htmlFor="sameAsPickup">{trans('website.sameAsPickup')}</Label>
                                    </div>
                                </RadioGroup>
                            </div>

                            <div className="grid w-full gap-2">
                                <Label htmlFor="feul_cost_responsible">{trans('website.isRentalResponsible')}</Label>
                                <RadioGroup
                                    defaultValue={data.feul_cost_responsible}
                                    onValueChange={(value) => setData('feul_cost_responsible', value)}
                                >
                                    <div className="flex items-center gap-3">
                                        <RadioGroupItem value="Yes" id="yesResponsible" />
                                        <Label htmlFor="yesResponsible">{trans('website.yes')}</Label>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <RadioGroupItem value="No" id="noResponsible" />
                                        <Label htmlFor="noResponsible">{trans('website.no')}</Label>
                                    </div>
                                </RadioGroup>
                            </div>
                        </div>
                    </div>

                    <div className="border-b pb-5">
                        <h3 className="text-base font-medium">5: {trans('website.documentsToProvide')}</h3>
                        <div className="mt-5 space-y-4">
                            <div className="grid w-full gap-2">
                                <Label htmlFor="photo">{trans('website.copyAvatar')}</Label>
                                <ImageUploader
                                    name="avatar"
                                    onChange={(files: File[]) => {
                                        setData('avatar', files[0]);
                                    }}
                                    error={errors.avatar}
                                    initialPreview={[]}
                                    multiple={false}
                                />

                                <InputError className="mt-2" message={errors.avatar} />
                            </div>

                            <div className="grid w-full gap-2">
                                <Label htmlFor="identity_image">{trans('website.copyIdentityImage')}</Label>
                                <ImageUploader
                                    name="identity_image"
                                    onChange={(files: File[]) => {
                                        setData('identity_image', files[0]);
                                    }}
                                    error={errors.identity_image}
                                    initialPreview={[]}
                                    multiple={false}
                                />

                                <InputError className="mt-2" message={errors.identity_image} />
                            </div>

                            <div className="grid w-full gap-2">
                                <Label htmlFor="driving_license_image">{trans('website.copyDriverLicenseImage')}</Label>
                                <ImageUploader
                                    name="driving_license_image"
                                    onChange={(files: File[]) => {
                                        setData('driving_license_image', files[0]);
                                    }}
                                    error={errors.driving_license_image}
                                    initialPreview={[]}
                                    multiple={false}
                                />

                                <InputError className="mt-2" message={errors.driving_license_image} />
                            </div>
                        </div>
                    </div>

                    <div className="border-b pb-5">
                        <h3 className="text-base font-medium">6: {trans('website.legalAgreement')}</h3>
                        <div className="mt-5 space-y-4">
                            <div className="flex items-center gap-3">
                                <Checkbox
                                    id="extraCharges"
                                    checked={data.extra_charges}
                                    onCheckedChange={(value: boolean) => setData('extra_charges', value)}
                                />
                                <Label htmlFor="extraCharges" className="font-normal">
                                    {trans('website.agreeForAdditionalCharges')}
                                </Label>
                            </div>
                            <div className="flex items-center gap-3">
                                <Checkbox
                                    id="informationCorrect"
                                    checked={data.info_correct}
                                    onCheckedChange={(value: boolean) => setData('info_correct', value)}
                                />
                                <Label htmlFor="informationCorrect" className="font-normal">
                                    {trans('website.agreeInfoCorrect')}
                                </Label>
                            </div>
                        </div>
                    </div>

                    <div className="my-5 text-center">
                        <Button variant={'theme'} disabled={processing || !data.extra_charges || !data.info_correct}>
                            {processing ? trans('website.pleaseWait') : trans('website.submitRequest')}
                        </Button>
                    </div>
                </form>

                <SuccessDialog
                    open={open}
                    onClose={() => {
                        setOpen(!open);
                        router.get(route('homepage'));
                    }}
                    title={trans('website.rentaRequestSubmitted')}
                />
            </div>
        </div>
    );
}

<?php

namespace App\Http\Controllers\Website;

use App\Enums\CarRentalStatus;
use App\Enums\CarStatus;
use App\Enums\UserRole;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreRentalRequest;
use App\Http\Resources\Website\CarResource;
use App\Models\Car;
use App\Models\RentalRequest;
use App\Models\User;
use App\Notifications\NewRentalRequestNotification;
use App\Notifications\RentalStatusUpdated;
use App\Notifications\WelcomeNotification;
use App\Traits\FileUpload;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Illuminate\Support\Facades\DB;

class CarRentalController extends Controller
{
    use FileUpload;

    public function index(Request $request)
    {
        // check to verify all inputs are there with no empty value, if yes return back
        if ($request->pickUp == '' || $request->dropOff == '' || $request->pickUpDate == '' || $request->dropOffDate == '') {
            return back()->with('error', 'All fields are required');
        }

        // find out all avaiale cars fro database
        $cars = Car::query()
            ->where('status', CarStatus::AVAILABLE->value)
            ->where('active', true)
            ->get();

        return Inertia::render('website/booking/car-rentals', [
            'pickUp' => $request->pickUp,
            'dropOff' => $request->dropOff,
            'pickUpDate' => $request->pickUpDate,
            'dropOffDate' => $request->dropOffDate,
            'cars' => CarResource::collection($cars)
        ]);
    }

    public function store(StoreRentalRequest $request)
    {
        try {
            DB::beginTransaction();
            $data = $request->validated();
            $temporaryPassword = str()->random(16);

            $user = User::firstOrCreate(['email' => $request->email], [
                'role_id' => UserRole::USER->value,
                'name' => $request->full_name,
                'phone' => $request->phone,
                'email' => $request->email,
                'password' => Hash::make($temporaryPassword)
            ]);
            $car = Car::where('uuid', $request->car_id)->first();

            $data['user_id'] = $user->id;
            $data['car_id'] = $car->id;
            $data['identity_image'] = $this->fileUpload($request->file('identity_image'), 'identity_images')['file_path'];
            $data['driving_license_image'] = $this->fileUpload($request->file('driving_license_image'), 'driving_license_images')['file_path'];
            $data['avatar'] = $this->fileUpload($request->file('avatar'), 'avatars')['file_path'];

            $rentalRequest = RentalRequest::create($data);

            DB::commit();

            // send welcome notification to newly created user
            if ($user->wasRecentlyCreated) {
                $user->notify(new WelcomeNotification($temporaryPassword));
            }

            // send notification to user about rental request
            $user->notify(new RentalStatusUpdated(CarRentalStatus::PENDING));

            // send order placed notification to admin
            foreach (User::where('role_id', UserRole::ADMIN->value)->get() as $admin) {
                $admin->notify(new NewRentalRequestNotification($rentalRequest));
            }

        } catch (\Exception $e) {
            DB::rollBack();
            return redirect()->back()->withErrors($e->getMessage());
        }

    }
}


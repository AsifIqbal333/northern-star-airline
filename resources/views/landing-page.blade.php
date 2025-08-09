<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">

<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <title>{{ config('app.name', 'Laravel') }}</title>
    <link rel="icon" type="image/x-icon" href="{{ asset('favicon.png') }}">

    <!-- Fonts -->
    <link rel="preconnect" href="https://fonts.bunny.net">
    <link href="https://fonts.bunny.net/css?family=figtree:400,500,600&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/css/all.min.css">
    <style>
        body {
            scroll-behavior: smooth;
        }

        .hero-section {
            background-image: linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('{{ asset('images/banners/e7a76925bd765bbf37c1123b8194a7f1.png') }}');
            background-size: cover;
            background-position: center;
            height: 100vh;
        }

        .hero-content {
            padding-top: 150px;
        }

        .booking-tabs {
            background-color: white;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
            margin-top: 30px;
            max-width: 800px;
        }

        .tab-active {
            border-bottom: 2px solid #F59E0B;
            color: #F59E0B;
        }

        .search-form {
            padding: 30px 20px;
        }

        .custom-radio input[type="radio"] {
            appearance: none;
            width: 20px;
            height: 20px;
            border: 2px solid #ccc;
            border-radius: 50%;
            margin-right: 5px;
            position: relative;
            top: 4px;
        }

        .custom-radio input[type="radio"]:checked {
            border-color: #F59E0B;
        }

        .custom-radio input[type="radio"]:checked::before {
            content: "";
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 10px;
            height: 10px;
            background-color: #F59E0B;
            border-radius: 50%;
        }

        .hero-bottom-curve {
            position: absolute;
            bottom: 0;
            left: 0;
            width: 100%;
            height: 70px;
            background-color: white;
            border-top-left-radius: 100%;
            border-top-right-radius: 100%;
        }
    </style>

    <!-- Scripts -->
    @vite(['resources/css/app.css'])
</head>

<body class="">
    <!-- Header/Navigation -->
    <header class="absolute top-0 left-0 w-full z-10">
        <div class="container mx-auto px-4 py-4">
            <div class="flex justify-between items-center">
                <!-- Logo -->
                <div class="flex items-center">
                    <a href="#" class="flex items-center">
                        <svg class="w-10 h-10 text-white" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2L4 12h3v8h10v-8h3L12 2z" />
                        </svg>
                        <span class="text-white font-semibold ml-2 text-lg">NorthernStar</span>
                    </a>
                </div>

                <!-- Main Navigation -->
                <nav class="hidden md:flex space-x-6">
                    <a href="#" class="text-yellow-500 font-medium">Home</a>
                    <a href="#" class="text-white hover:text-yellow-500 transition duration-300">About Tigrai</a>
                    <a href="#" class="text-white hover:text-yellow-500 transition duration-300">Visit Tigre</a>
                    <a href="#" class="text-white hover:text-yellow-500 transition duration-300">Booking</a>
                    <a href="#" class="text-white hover:text-yellow-500 transition duration-300">Shop tigra</a>
                    <a href="#" class="text-white hover:text-yellow-500 transition duration-300">WolkaMiles</a>
                    <a href="#" class="text-white hover:text-yellow-500 transition duration-300">Corporate</a>
                    <a href="#" class="text-white hover:text-yellow-500 transition duration-300">Support</a>
                </nav>

                <!-- Right Navigation -->
                <div class="flex items-center space-x-4">
                    <!-- Search -->
                    <button class="text-white p-2">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                        </svg>
                    </button>

                    <!-- Cart -->
                    <button class="text-white p-2">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z">
                            </path>
                        </svg>
                    </button>

                    <!-- Login Button -->
                    <a href="#"
                        class="bg-yellow-500 hover:bg-yellow-600 text-white py-2 px-6 rounded-md font-medium transition duration-300">Login</a>

                    <!-- Mobile Menu Button (Hidden on larger screens) -->
                    <button class="md:hidden text-white">
                        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"
                            xmlns="http://www.w3.org/2000/svg">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                d="M4 6h16M4 12h16m-7 6h7"></path>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    </header>

    <!-- Hero Section -->
    <section class="hero-section relative">
        <div class="container mx-auto px-4 relative z-10">
            <div class="hero-content text-white max-w-3xl">
                <h1 class="text-5xl font-bold mb-4 leading-tight">Explore The Heart Of Tigrai</h1>
                <p class="text-lg mb-8">Explore Tigrai's iconic landmarks and breathtaking landscapes.</p>
                <a href="#"
                    class="bg-yellow-500 hover:bg-yellow-600 text-white py-3 px-8 rounded-md font-medium transition duration-300 inline-block">Book
                    A Flight</a>
            </div>

            <!-- Booking Form Tabs -->
            <div class="booking-tabs w-full mx-auto">
                <!-- Tabs -->
                <div class="flex border-b">
                    <button class="px-6 py-3 font-medium tab-active">Flights</button>
                    <button class="px-6 py-3 font-medium text-gray-600 hover:text-yellow-500">Car Rentals</button>
                    <button class="px-6 py-3 font-medium text-gray-600 hover:text-yellow-500">Hotels</button>
                </div>

                <!-- Search Form -->
                <div class="search-form">
                    <!-- Trip Type Selection -->
                    <div class="flex space-x-8 mb-6">
                        <label class="custom-radio flex items-center">
                            <input type="radio" name="trip-type" checked>
                            <span class="text-gray-800 ml-1">Round Trip</span>
                        </label>
                        <label class="custom-radio flex items-center">
                            <input type="radio" name="trip-type">
                            <span class="text-gray-800 ml-1">One way</span>
                        </label>
                        <label class="custom-radio flex items-center">
                            <input type="radio" name="trip-type">
                            <span class="text-gray-800 ml-1">Multi-city</span>
                        </label>
                    </div>

                    <!-- Search Fields -->
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label class="text-gray-600 block mb-1">From</label>
                            <input type="text" class="w-full p-3 bg-gray-100 rounded-md border border-gray-200"
                                placeholder="City or Airport">
                        </div>
                        <div>
                            <label class="text-gray-600 block mb-1">To</label>
                            <input type="text" class="w-full p-3 bg-gray-100 rounded-md border border-gray-200"
                                placeholder="City or Airport">
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <!-- Bottom curve -->
        <div class="hero-bottom-curve"></div>
    </section>

    <!-- JavaScript for Mobile Menu Toggle -->
    <script>
        document.getElementById('mobile-menu-button').addEventListener('click', function() {
            const mobileMenu = document.getElementById('mobile-menu');
            mobileMenu.classList.toggle('hidden');
        });

        // Close mobile menu when clicking on a menu item
        const mobileMenuItems = document.querySelectorAll('#mobile-menu a');
        mobileMenuItems.forEach(item => {
            item.addEventListener('click', function() {
                document.getElementById('mobile-menu').classList.add('hidden');
            });
        });
    </script>
</body>

</html>

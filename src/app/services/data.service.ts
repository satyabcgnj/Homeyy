import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})
export class DataService {



    heroContent: any = {
        roofing: {
            title: `Get Free Quotes from Top <br>Local Roofing Contractors <br>under 2 hours.`,
            description: `We have protected over 100 homes in your city over last 2 years. Licensed, insured, and backed by a lifetime workmanship warranty. Free inspection — same-day response`,
            buttonText: 'Get Free Affordable Quotes',
            backgroundImage: '../../../../assets/images/banners/roofing_banner.jpg'
        },

        bathroom: {
            title: `Get Free Quotes your <br>Bathroom Remodelling <br>under 2 hours.`,
            description: `Licensed contractors, designer-grade materials, and a fixed-price guarantee — your project stays on time and on budget.`,
            buttonText: 'Get Free Affordable Quotes',
            backgroundImage: '../../../../assets/images/banners/Bathroom.jpg'
        },

        window: {
            title: `Get Free Quotes your <br>Windows Remodelling <br>under 2 hours.`,
            description: `Energy Star certified products, professional installation, and a lifetime warranty that transfers when you sell your home.`,
            buttonText: 'Get Free Affordable Quotes',
            backgroundImage: '../../../../assets/images/banners/window.jpg'
        },

        hvac: {
            title: `Get Free Quotes from Top <br>Local HVAC Contractors <br>under 2 hours.`,
            description: `We have protected over 100 homes in your city over last 2 years. Licensed, insured, and backed by a lifetime workmanship warranty. Free inspection — same-day response.`,
            buttonText: 'Get Free Affordable Quotes',
            backgroundImage: '../../../../assets/images/banners/hvac.jpg'
        },

        siding: {
            title: `Get Free Quotes your <br>Siding Remodelling <br>under 2 hours.`,
            description: `We have protected over 100 homes in your city over last 2 years. Licensed, insured, and backed by a lifetime workmanship warranty. Free inspection — same-day response.`,
            buttonText: 'Get Free Affordable Quotes',
            backgroundImage: '../../../../assets/images/banners/siding.jpg'
        },

        kitchen: {
            title: `Get Free Quotes your <br>Kitchen Remodelling <br>under 2 hours.`,
            description: `We have protected over 100 homes in your city over last 2 years. Licensed, insured, and backed by a lifetime workmanship warranty. Free inspection — same-day response.`,
            buttonText: 'Get Free Affordable Quotes',
            backgroundImage: '../../../../assets/images/banners/siding.jpg'
        },

        plumbing: {
            title: `Get Free Quotes your <br>Plumbing Remodelling <br>under 2 hours.`,
            description: `We have protected over 100 homes in your city over last 2 years. Licensed, insured, and backed by a lifetime workmanship warranty. Free inspection — same-day response.`,
            buttonText: 'Get Free Affordable Quotes',
            backgroundImage: '../../../../assets/images/banners/siding.jpg'
        },
        door: {
            title: `Get Free Quotes your <br>Door Remodelling <br>under 2 hours.`,
            description: `We have protected over 100 homes in your city over last 2 years. Licensed, insured, and backed by a lifetime workmanship warranty. Free inspection — same-day response.`,
            buttonText: 'Get Free Affordable Quotes',
            backgroundImage: '../../../../assets/images/banners/siding.jpg'
        },
        flooring: {
            title: `Get Free Quotes your <br> Flooring Remodelling <br>under 2 hours.`,
            description: `We have protected over 100 homes in your city over last 2 years. Licensed, insured, and backed by a lifetime workmanship warranty. Free inspection — same-day response.`,
            buttonText: 'Get Free Affordable Quotes',
            backgroundImage: '../../../../assets/images/banners/siding.jpg'
        },
        gutter: {
            title: `Get Free Quotes your <br>Gutter Remodelling <br>under 2 hours.`,
            description: `We have protected over 100 homes in your city over last 2 years. Licensed, insured, and backed by a lifetime workmanship warranty. Free inspection — same-day response.`,
            buttonText: 'Get Free Affordable Quotes',
            backgroundImage: '../../../../assets/images/banners/siding.jpg'
        },
        fencing: {
            title: `Get Free Quotes your <br>Fencing Remodelling <br>under 2 hours.`,
            description: `We have protected over 100 homes in your city over last 2 years. Licensed, insured, and backed by a lifetime workmanship warranty. Free inspection — same-day response.`,
            buttonText: 'Get Free Affordable Quotes',
            backgroundImage: '../../../../assets/images/banners/siding.jpg'
        },
        solar: {
            title: `Get Free Quotes your <br>Solar Remodelling <br>under 2 hours.`,
            description: `We have protected over 100 homes in your city over last 2 years. Licensed, insured, and backed by a lifetime workmanship warranty. Free inspection — same-day response.`,
            buttonText: 'Get Free Affordable Quotes',
            backgroundImage: '../../../../assets/images/banners/siding.jpg'
        },
        homesecurity: {
            title: `Get Free Quotes your <br>Home Security Remodelling <br>under 2 hours.`,
            description: `We have protected over 100 homes in your city over last 2 years. Licensed, insured, and backed by a lifetime workmanship warranty. Free inspection — same-day response.`,
            buttonText: 'Get Free Affordable Quotes',
            backgroundImage: '../../../../assets/images/banners/siding.jpg'
        }
  
    };

    // *\----------------------------- feature-strip ------------------------------------\*

    features = [
        {
            img: '../../../../assets/images/home/home_01.svg',
            line1: 'Financing',
            line2: 'available'
        },
        {
            img: '../../../../assets/images/home/home_03.svg',
            line1: 'Professional',
            line2: 'Expertise'
        },
        {
            img: '../../../../assets/images/home/home_02.svg',
            line1: 'Same-Day',
            line2: 'Response'
        }
    ];

    // *\----------------------------- About-Us ------------------------------------\*

    aboutContent: any = {
        roofing: {
            tag: 'ABOUT US',
            title: 'Reliable Roofing Services You Can Trust',
            description: 'We provide expert roof repairs, replacements, and inspections for residential and commercial properties.',
            image: '../../../../assets/images/home/about-1.jpg',
            experience: '25+',
            experienceText: 'Year Of <br> Experience',
            buttonText: 'About Us',
            phone: '1-555-111-111',
            features: [
                {
                    icon: 'fa-solid fa-award',
                    title: 'Find top contractors',
                    description: 'We make it easy to find top-rated and prescreened bathroom remodeling companies near you.'
                },
                {
                    icon: 'fa-solid fa-hand-holding-dollar',
                    title: 'Compare Prices',
                    description:
                        'The easiest way to get bids from several bathroom manufacturers and contractors.'
                },
                {
                    icon: 'fa-solid fa-hourglass-half',
                    title: 'Increase Home Value',
                    description:
                        'Improve your curb appeal and invest in your home with premium bathroom.'
                },
                {
                    icon: 'fa-solid fa-headset',
                    title: '100% Free Quote',
                    description:
                        'Get free quotes from several of the top bathroom remodeling companies in your.'
                }
            ]
        },

        bathroom: {
            tag: 'ABOUT US',
            title: 'Reliable Plumbing Services You Can Trust',
            description: 'We deliver reliable plumbing solutions for everything from small repairs to major installations.',
            image: '../../../../assets/images/banners/about-3.jpg',
            experience: '25+',
            experienceText: 'Year Of <br> Experience',
            buttonText: 'About Us',
            phone: '1-555-678-888',
            features: [
                {
                    icon: 'fa-solid fa-award',
                    title: 'Find top contractors',
                    description: 'We make it easy to find top-rated and prescreened bathroom remodeling companies near you.'
                },
                {
                    icon: 'fa-solid fa-hand-holding-dollar',
                    title: 'Compare Prices',
                    description:
                        'The easiest way to get bids from several bathroom manufacturers and contractors.'
                },
                {
                    icon: 'fa-solid fa-hourglass-half',
                    title: 'Increase Home Value',
                    description:
                        'Improve your curb appeal and invest in your home with premium bathroom.'
                },
                {
                    icon: 'fa-solid fa-headset',
                    title: '100% Free Quote',
                    description:
                        'Get free quotes from several of the top bathroom remodeling companies in your.'
                }
            ]
        },

        window: {
            tag: 'ABOUT US',
            title: 'Professional HVAC Experts',
            description: 'Heating, cooling, installation, and maintenance services from certified technicians.',
            image: '../../../../assets/images/banners/about-1.jpg',
            experience: '20+',
            experienceText: 'Year Of <br> Experience',
            buttonText: 'About Us',
            phone: '1-555-222-333',
            features: [
                {
                    icon: 'fa-solid fa-award',
                    title: 'Find top contractors',
                    description: 'We make it easy to find top-rated and prescreened bathroom remodeling companies near you.'
                },
                {
                    icon: 'fa-solid fa-hand-holding-dollar',
                    title: 'Compare Prices',
                    description:
                        'The easiest way to get bids from several bathroom manufacturers and contractors.'
                },
                {
                    icon: 'fa-solid fa-hourglass-half',
                    title: 'Increase Home Value',
                    description:
                        'Improve your curb appeal and invest in your home with premium bathroom.'
                },
                {
                    icon: 'fa-solid fa-headset',
                    title: '100% Free Quote',
                    description:
                        'Get free quotes from several of the top bathroom remodeling companies in your.'
                }
            ]
        },

        hvac: {
            tag: 'ABOUT US',
            title: 'Reliable Plumbing Services You Can Trust',
            description: 'We deliver reliable plumbing solutions for everything from small repairs to major installations.',
            image: '../../../../assets/images/banners/about-2.jpg',
            experience: '25+',
            experienceText: 'Year Of <br> Experience',
            buttonText: 'About Us',
            phone: '1-555-678-888',
            features: [
                {
                    icon: 'fa-solid fa-award',
                    title: 'Find top contractors',
                    description: 'We make it easy to find top-rated and prescreened bathroom remodeling companies near you.'
                },
                {
                    icon: 'fa-solid fa-hand-holding-dollar',
                    title: 'Compare Prices',
                    description:
                        'The easiest way to get bids from several bathroom manufacturers and contractors.'
                },
                {
                    icon: 'fa-solid fa-hourglass-half',
                    title: 'Increase Home Value',
                    description:
                        'Improve your curb appeal and invest in your home with premium bathroom.'
                },
                {
                    icon: 'fa-solid fa-headset',
                    title: '100% Free Quote',
                    description:
                        'Get free quotes from several of the top bathroom remodeling companies in your.'
                }
            ]
        },

        siding: {
            tag: 'ABOUT US',
            title: 'Reliable Plumbing Services You Can Trust',
            description: 'We deliver reliable plumbing solutions for everything from small repairs to major installations.',
            image: '../../../../assets/images/banners/about-4.jpg',
            experience: '25+',
            experienceText: 'Year Of <br> Experience',
            buttonText: 'About Us',
            phone: '1-555-678-888',
            features: [
                {
                    icon: 'fa-solid fa-award',
                    title: 'Find top contractors',
                    description: 'We make it easy to find top-rated and prescreened bathroom remodeling companies near you.'
                },
                {
                    icon: 'fa-solid fa-hand-holding-dollar',
                    title: 'Compare Prices',
                    description:
                        'The easiest way to get bids from several bathroom manufacturers and contractors.'
                },
                {
                    icon: 'fa-solid fa-hourglass-half',
                    title: 'Increase Home Value',
                    description:
                        'Improve your curb appeal and invest in your home with premium bathroom.'
                },
                {
                    icon: 'fa-solid fa-headset',
                    title: '100% Free Quote',
                    description:
                        'Get free quotes from several of the top bathroom remodeling companies in your.'
                }
            ]
        },


        kitchen: {
            tag: 'ABOUT US',
            title: 'Reliable Plumbing Services You Can Trust',
            description: 'We deliver reliable plumbing solutions for everything from small repairs to major installations.',
            image: '../../../../assets/images/banners/about-4.jpg',
            experience: '25+',
            experienceText: 'Year Of <br> Experience',
            buttonText: 'About Us',
            phone: '1-555-678-888',
            features: [
                {
                    icon: 'fa-solid fa-award',
                    title: 'Find top contractors',
                    description: 'We make it easy to find top-rated and prescreened bathroom remodeling companies near you.'
                },
                {
                    icon: 'fa-solid fa-hand-holding-dollar',
                    title: 'Compare Prices',
                    description:
                        'The easiest way to get bids from several bathroom manufacturers and contractors.'
                },
                {
                    icon: 'fa-solid fa-hourglass-half',
                    title: 'Increase Home Value',
                    description:
                        'Improve your curb appeal and invest in your home with premium bathroom.'
                },
                {
                    icon: 'fa-solid fa-headset',
                    title: '100% Free Quote',
                    description:
                        'Get free quotes from several of the top bathroom remodeling companies in your.'
                }
            ]
        },

        plumbing: {
            tag: 'ABOUT US',
            title: 'Reliable Plumbing Services You Can Trust',
            description: 'We deliver reliable plumbing solutions for everything from small repairs to major installations.',
            image: '../../../../assets/images/banners/about-4.jpg',
            experience: '25+',
            experienceText: 'Year Of <br> Experience',
            buttonText: 'About Us',
            phone: '1-555-678-888',
            features: [
                {
                    icon: 'fa-solid fa-award',
                    title: 'Find top contractors',
                    description: 'We make it easy to find top-rated and prescreened bathroom remodeling companies near you.'
                },
                {
                    icon: 'fa-solid fa-hand-holding-dollar',
                    title: 'Compare Prices',
                    description:
                        'The easiest way to get bids from several bathroom manufacturers and contractors.'
                },
                {
                    icon: 'fa-solid fa-hourglass-half',
                    title: 'Increase Home Value',
                    description:
                        'Improve your curb appeal and invest in your home with premium bathroom.'
                },
                {
                    icon: 'fa-solid fa-headset',
                    title: '100% Free Quote',
                    description:
                        'Get free quotes from several of the top bathroom remodeling companies in your.'
                }
            ]
        },

        door: {
            tag: 'ABOUT US',
            title: 'Reliable Plumbing Services You Can Trust',
            description: 'We deliver reliable plumbing solutions for everything from small repairs to major installations.',
            image: '../../../../assets/images/banners/about-4.jpg',
            experience: '25+',
            experienceText: 'Year Of <br> Experience',
            buttonText: 'About Us',
            phone: '1-555-678-888',
            features: [
                {
                    icon: 'fa-solid fa-award',
                    title: 'Find top contractors',
                    description: 'We make it easy to find top-rated and prescreened bathroom remodeling companies near you.'
                },
                {
                    icon: 'fa-solid fa-hand-holding-dollar',
                    title: 'Compare Prices',
                    description:
                        'The easiest way to get bids from several bathroom manufacturers and contractors.'
                },
                {
                    icon: 'fa-solid fa-hourglass-half',
                    title: 'Increase Home Value',
                    description:
                        'Improve your curb appeal and invest in your home with premium bathroom.'
                },
                {
                    icon: 'fa-solid fa-headset',
                    title: '100% Free Quote',
                    description:
                        'Get free quotes from several of the top bathroom remodeling companies in your.'
                }
            ]
        },

        flooring: {
            tag: 'ABOUT US',
            title: 'Reliable Plumbing Services You Can Trust',
            description: 'We deliver reliable plumbing solutions for everything from small repairs to major installations.',
            image: '../../../../assets/images/banners/about-4.jpg',
            experience: '25+',
            experienceText: 'Year Of <br> Experience',
            buttonText: 'About Us',
            phone: '1-555-678-888',
            features: [
                {
                    icon: 'fa-solid fa-award',
                    title: 'Find top contractors',
                    description: 'We make it easy to find top-rated and prescreened bathroom remodeling companies near you.'
                },
                {
                    icon: 'fa-solid fa-hand-holding-dollar',
                    title: 'Compare Prices',
                    description:
                        'The easiest way to get bids from several bathroom manufacturers and contractors.'
                },
                {
                    icon: 'fa-solid fa-hourglass-half',
                    title: 'Increase Home Value',
                    description:
                        'Improve your curb appeal and invest in your home with premium bathroom.'
                },
                {
                    icon: 'fa-solid fa-headset',
                    title: '100% Free Quote',
                    description:
                        'Get free quotes from several of the top bathroom remodeling companies in your.'
                }
            ]
        },

        gutter: {
            tag: 'ABOUT US',
            title: 'Reliable Plumbing Services You Can Trust',
            description: 'We deliver reliable plumbing solutions for everything from small repairs to major installations.',
            image: '../../../../assets/images/banners/about-4.jpg',
            experience: '25+',
            experienceText: 'Year Of <br> Experience',
            buttonText: 'About Us',
            phone: '1-555-678-888',
            features: [
                {
                    icon: 'fa-solid fa-award',
                    title: 'Find top contractors',
                    description: 'We make it easy to find top-rated and prescreened bathroom remodeling companies near you.'
                },
                {
                    icon: 'fa-solid fa-hand-holding-dollar',
                    title: 'Compare Prices',
                    description:
                        'The easiest way to get bids from several bathroom manufacturers and contractors.'
                },
                {
                    icon: 'fa-solid fa-hourglass-half',
                    title: 'Increase Home Value',
                    description:
                        'Improve your curb appeal and invest in your home with premium bathroom.'
                },
                {
                    icon: 'fa-solid fa-headset',
                    title: '100% Free Quote',
                    description:
                        'Get free quotes from several of the top bathroom remodeling companies in your.'
                }
            ]
        },

        fencing: {
            tag: 'ABOUT US',
            title: 'Reliable Plumbing Services You Can Trust',
            description: 'We deliver reliable plumbing solutions for everything from small repairs to major installations.',
            image: '../../../../assets/images/banners/about-4.jpg',
            experience: '25+',
            experienceText: 'Year Of <br> Experience',
            buttonText: 'About Us',
            phone: '1-555-678-888',
            features: [
                {
                    icon: 'fa-solid fa-award',
                    title: 'Find top contractors',
                    description: 'We make it easy to find top-rated and prescreened bathroom remodeling companies near you.'
                },
                {
                    icon: 'fa-solid fa-hand-holding-dollar',
                    title: 'Compare Prices',
                    description:
                        'The easiest way to get bids from several bathroom manufacturers and contractors.'
                },
                {
                    icon: 'fa-solid fa-hourglass-half',
                    title: 'Increase Home Value',
                    description:
                        'Improve your curb appeal and invest in your home with premium bathroom.'
                },
                {
                    icon: 'fa-solid fa-headset',
                    title: '100% Free Quote',
                    description:
                        'Get free quotes from several of the top bathroom remodeling companies in your.'
                }
            ]
        },

        solar: {
            tag: 'ABOUT US',
            title: 'Reliable Plumbing Services You Can Trust',
            description: 'We deliver reliable plumbing solutions for everything from small repairs to major installations.',
            image: '../../../../assets/images/banners/about-4.jpg',
            experience: '25+',
            experienceText: 'Year Of <br> Experience',
            buttonText: 'About Us',
            phone: '1-555-678-888',
            features: [
                {
                    icon: 'fa-solid fa-award',
                    title: 'Find top contractors',
                    description: 'We make it easy to find top-rated and prescreened bathroom remodeling companies near you.'
                },
                {
                    icon: 'fa-solid fa-hand-holding-dollar',
                    title: 'Compare Prices',
                    description:
                        'The easiest way to get bids from several bathroom manufacturers and contractors.'
                },
                {
                    icon: 'fa-solid fa-hourglass-half',
                    title: 'Increase Home Value',
                    description:
                        'Improve your curb appeal and invest in your home with premium bathroom.'
                },
                {
                    icon: 'fa-solid fa-headset',
                    title: '100% Free Quote',
                    description:
                        'Get free quotes from several of the top bathroom remodeling companies in your.'
                }
            ]
        },

        homesecurity: {
            tag: 'ABOUT US',
            title: 'Reliable Plumbing Services You Can Trust',
            description: 'We deliver reliable plumbing solutions for everything from small repairs to major installations.',
            image: '../../../../assets/images/banners/about-4.jpg',
            experience: '25+',
            experienceText: 'Year Of <br> Experience',
            buttonText: 'About Us',
            phone: '1-555-678-888',
            features: [
                {
                    icon: 'fa-solid fa-award',
                    title: 'Find top contractors',
                    description: 'We make it easy to find top-rated and prescreened bathroom remodeling companies near you.'
                },
                {
                    icon: 'fa-solid fa-hand-holding-dollar',
                    title: 'Compare Prices',
                    description:
                        'The easiest way to get bids from several bathroom manufacturers and contractors.'
                },
                {
                    icon: 'fa-solid fa-hourglass-half',
                    title: 'Increase Home Value',
                    description:
                        'Improve your curb appeal and invest in your home with premium bathroom.'
                },
                {
                    icon: 'fa-solid fa-headset',
                    title: '100% Free Quote',
                    description:
                        'Get free quotes from several of the top bathroom remodeling companies in your.'
                }
            ]
        },

    };


    // *\----------------------------- stats Content  ------------------------------------\*
    statsContent: any = {

        roofing: [
            { target: 80, suffix: '+', title: 'Roofs Installed in your city' },
            { target: 5, suffix: ' Yrs', title: 'Serving all arounf USA ' },
            { target: 5, suffix: '.0 ★', title: 'Google Rating (200+ Reviews)' },
            { target: 1, suffix: '-Day', title: 'Most Jobs Completed Same Day ' }
        ],

        bathroom: [
            { target: 200, suffix: ' +', title: 'Bathrooms Remodeled in your city' },
            { target: 10, suffix: ' Yrs', title: 'Days Average Completion' },
            { target: 5, suffix: '.0 ★', title: 'Google Rating (150+ Reviews)' },
            { target: 100, suffix: '%', title: 'Fixed-Price Guarantee ' }
        ],

        window: [
            { target: 200, suffix: ' +', title: 'Windows Installed in your city' },
            { target: 1, suffix: ' Day', title: 'Most Whole-Home Installs' },
            { target: 5, suffix: '.0 ★', title: 'Google Rating (200+ Reviews)' },
            { target: 30, suffix: '%', title: 'Avg. Energy Bill Reduction' }
        ],

        hvac: [
            { target: 100, suffix: ' +', title: 'Systems Serviced in your city' },
            { target: 90, suffix: ' Min', title: 'Emergency Response Time' },
            { target: 5, suffix: '.0 ★', title: 'Google Rating (300+ Reviews)' },
            { target: 1, suffix: 'st Visit', title: 'Fixed Right the First Time' }
        ],

        siding: [
            { target: 200, suffix: ' +', title: 'Homes Sided in your city' },
            { target: 5, suffix: ' + Yrs', title: 'Certified Installer Experience' },
            { target: 5, suffix: '.0 ★', title: 'Google Rating (200+ Reviews)' },
            { target: 15, suffix: 'Yrs', title: 'Material Warranty (Fiber Cement)' }
        ],

        kitchen: [
            { target: 200, suffix: ' +', title: 'Homes Sided in your city' },
            { target: 5, suffix: ' + Yrs', title: 'Certified Installer Experience' },
            { target: 5, suffix: '.0 ★', title: 'Google Rating (200+ Reviews)' },
            { target: 15, suffix: 'Yrs', title: 'Material Warranty (Fiber Cement)' }
        ],
        
        plumbing: [
            { target: 200, suffix: ' +', title: 'Homes Sided in your city' },
            { target: 5, suffix: ' + Yrs', title: 'Certified Installer Experience' },
            { target: 5, suffix: '.0 ★', title: 'Google Rating (200+ Reviews)' },
            { target: 15, suffix: 'Yrs', title: 'Material Warranty (Fiber Cement)' }
        ],

        door: [
            { target: 200, suffix: ' +', title: 'Homes Sided in your city' },
            { target: 5, suffix: ' + Yrs', title: 'Certified Installer Experience' },
            { target: 5, suffix: '.0 ★', title: 'Google Rating (200+ Reviews)' },
            { target: 15, suffix: 'Yrs', title: 'Material Warranty (Fiber Cement)' }
        ],

        flooring: [
            { target: 200, suffix: ' +', title: 'Homes Sided in your city' },
            { target: 5, suffix: ' + Yrs', title: 'Certified Installer Experience' },
            { target: 5, suffix: '.0 ★', title: 'Google Rating (200+ Reviews)' },
            { target: 15, suffix: 'Yrs', title: 'Material Warranty (Fiber Cement)' }
        ],

        gutter: [
            { target: 200, suffix: ' +', title: 'Homes Sided in your city' },
            { target: 5, suffix: ' + Yrs', title: 'Certified Installer Experience' },
            { target: 5, suffix: '.0 ★', title: 'Google Rating (200+ Reviews)' },
            { target: 15, suffix: 'Yrs', title: 'Material Warranty (Fiber Cement)' }
        ],

        fencing: [
            { target: 200, suffix: ' +', title: 'Homes Sided in your city' },
            { target: 5, suffix: ' + Yrs', title: 'Certified Installer Experience' },
            { target: 5, suffix: '.0 ★', title: 'Google Rating (200+ Reviews)' },
            { target: 15, suffix: 'Yrs', title: 'Material Warranty (Fiber Cement)' }
        ],

        solar: [
            { target: 200, suffix: ' +', title: 'Homes Sided in your city' },
            { target: 5, suffix: ' + Yrs', title: 'Certified Installer Experience' },
            { target: 5, suffix: '.0 ★', title: 'Google Rating (200+ Reviews)' },
            { target: 15, suffix: 'Yrs', title: 'Material Warranty (Fiber Cement)' }
        ],

        homesecurity: [
            { target: 200, suffix: ' +', title: 'Homes Sided in your city' },
            { target: 5, suffix: ' + Yrs', title: 'Certified Installer Experience' },
            { target: 5, suffix: '.0 ★', title: 'Google Rating (200+ Reviews)' },
            { target: 15, suffix: 'Yrs', title: 'Material Warranty (Fiber Cement)' }
        ]

    };


    // *\----------------------------- services Content  ------------------------------------\*

    servicesContent: any = {
        roofing: {
            tag: 'WHAT WE DO?',
            title: 'Every Roof Need — One Trusted Team',
            description:
                ' From a single missing shingle to a full replacement, we handle it all with GAF-certified materials and a workmanship warranty that actually means something.',
            buttonText: 'View All Services',

            services: [
                {
                    title: 'Roof Repair',
                    image: '../../../../assets/images/home/services_1.jpg',
                    icon: 'fa-solid fa-faucet-drip',
                    description:
                        'Roof Repair Leaks, missing shingles, flashing failures - fixed fast before small damage becomes catastrophic. '
                },
                {
                    title: 'Roof Replacement',
                    image: '../../../../assets/images/home/services_2.jpg',
                    icon: 'fa-solid fa-toilet',
                    description:
                        'Full tear-off and replacement using premium shingles. Most jobs completed in one day.'
                },
                {
                    title: 'Roof Maintenance',
                    image: '../../../../assets/images/home/services_3.jpg',
                    icon: 'fa-solid fa-wrench',
                    description:
                        "Annual tune-ups that extend your roof's life by years — and keep your warranty valid"
                },
                {
                    title: 'Storm Damage Repair',
                    image: '../../../../assets/images/home/services_4.png',
                    icon: 'fa-solid fa-temperature-high',
                    description:
                        'Hail, wind, and water damage. We document everything for your insurance claim - at no extra cost.'
                },
                {
                    title: 'Free Roof Inspection ',
                    image: '../../../../assets/images/home/services_5.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        '40-point inspection with photo documentation. No obligation. No pressure. Just facts.'
                },
                {
                    title: 'Leak Detection',
                    image: '../../../../assets/images/home/services_6.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'We find the source — not just the symptom. Pinpoint diagnosis before any work begins.'
                }
            ]
        },

        bathroom: {
            tag: 'WHAT WE DO?',
            title: 'Every Bathroom Service Under One Roof',
            description:
                'Whether you want a full gut-and-rebuild or a targeted upgrade that refreshes the space, we have the team, the trades, and the materials to make it happen — on time and on budget.',
            buttonText: 'View All Services',

            services: [
                {
                    title: 'Full Bathroom Remodel',
                    image: 'https://hadiman-next.vercel.app/images/services/2-1.jpg',
                    icon: 'fa-solid fa-faucet-drip',
                    description:
                        'Complete gut-and-rebuild — new layout, tile, fixtures, lighting, and finishes. Your vision expertly executed'
                },
                {
                    title: 'Walk-In Shower Conversion',
                    image: 'https://hadiman-next.vercel.app/images/services/2-2.jpg',
                    icon: 'fa-solid fa-toilet',
                    description:
                        'Replace your tub with a stunning custom walk-in shower. Most conversions completed in 3–5 days.'
                },
                {
                    title: 'Walk-In Tub Installation',
                    image: 'https://hadiman-next.vercel.app/images/services/2-3.jpg',
                    icon: 'fa-solid fa-wrench',
                    description:
                        "Safe, accessible soaking tubs with low-entry thresholds, jets, and grab bars. Ideal for aging-in-place."
                },
                {
                    title: 'Vanity & Countertop Upgrade',
                    image: 'https://hadiman-next.vercel.app/images/services/2-4.jpg',
                    icon: 'fa-solid fa-temperature-high',
                    description:
                        'New vanity, double sinks, quartz or marble countertops — a high-impact refresh without a full remodel.'
                },
                {
                    title: 'Tile & Flooring',
                    image: 'https://hadiman-next.vercel.app/images/services/2-5.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Porcelain, ceramic, stone, or LVP. Floors, walls, and shower surrounds — waterproofed and grouted perfectly.'
                },
                {
                    title: 'Fixture & Plumbing Updates',
                    image: 'https://hadiman-next.vercel.app/images/services/2-6.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'Faucets, showerheads, toilets, and lighting. Modernize your bath in a day without touching the walls.'
                },
                {
                    title: 'Accessibility Modifications',
                    image: 'https://hadiman-next.vercel.app/images/services/2-5.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Grab bars, roll-in showers, comfort-height toilets — code-compliant modifications for safety and independence.'
                },
                {
                    title: 'Free Design Consultation',
                    image: 'https://hadiman-next.vercel.app/images/services/2-6.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'In-home meeting with samples, 3D renderings, and a no-obligation estimate. See your new bathroom before we build it.'
                }
            ]
        },

        window: {
            tag: 'WHAT WE DO?',
            title: 'Every Window Type. Every Style. One Expert Team.',
            description:
                'From single broken panes to whole-home replacements, we carry every major window style and brand — with certified installation that keeps your warranty intact and your home weather-tight.',
            buttonText: 'View All Services',

            services: [
                {
                    title: 'Window Replacement',
                    image: '../../../assets/images/home/services-1.jpg',
                    icon: 'fa-solid fa-faucet-drip',
                    description:
                        'Full single or multi-window replacement. Energy-efficient, custom-fit, installed in a single day for most homes.'
                },
                {
                    title: 'Window Repair',
                    image: 'https://hadiman-next.vercel.app/images/services/2-2.jpg',
                    icon: 'fa-solid fa-toilet',
                    description:
                        'Fogged glass, broken seals, cracked frames, hardware failures — repaired without full replacement where possible.'
                },
                {
                    title: 'Storm Windows',
                    image: 'https://hadiman-next.vercel.app/images/services/2-3.jpg',
                    icon: 'fa-solid fa-wrench',
                    description:
                        "Heavy-duty impact-resistant windows for storm protection. Lower insurance premiums, superior noise reduction."
                },
                {
                    title: 'Bay & Bow Windows',
                    image: 'https://hadiman-next.vercel.app/images/services/2-4.jpg',
                    icon: 'fa-solid fa-temperature-high',
                    description:
                        'Expand your space, capture views, and flood rooms with natural light. Custom-built and installed to code.'
                },
                {
                    title: 'Egress Windows',
                    image: 'https://hadiman-next.vercel.app/images/services/2-5.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Code-compliant basement egress windows — required for legal bedrooms and critical for fire safety.'
                },
                {
                    title: 'Sliding Glass Doors',
                    image: 'https://hadiman-next.vercel.app/images/services/2-6.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'New sliding patio doors to match your replacement windows. Energy-efficient frames and secure locking systems.'
                }, {
                    title: 'Commercial Windows',
                    image: 'https://hadiman-next.vercel.app/images/services/2-5.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Office, retail, and multi-family window replacement. Storefront glazing, curtain wall repairs, and bulk pricing.'
                },
                {
                    title: 'Free Energy Audit',
                    image: 'https://hadiman-next.vercel.app/images/services/2-6.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        "We measure your current windows' performance and show you exactly how much you'll save — in writing."
                }
            ]
        },

        hvac: {
            tag: 'WHAT WE DO?',
            title: 'Heating, Cooling & Everything In Between',
            description:
                'One call handles it all. Whether your AC is struggling in July or your furnace quits in January, our NATE-certified technicians are ready — with fully stocked trucks so most repairs are done in a single visit.',
            buttonText: 'View All Services',

            services: [
                {
                    title: 'AC Repair',
                    image: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    icon: 'fa-solid fa-faucet-drip',
                    description:
                        'Not cooling? Strange noises? We diagnose and fix all makes and models — same day, upfront price.'
                },
                {
                    title: 'Furnace Repair',
                    image: 'https://hadiman-next.vercel.app/images/services/3-2.jpg',
                    icon: 'fa-solid fa-toilet',
                    description:
                        'No heat? Yellow flame? We restore warmth fast — 24/7 emergency service, all brands.'
                },
                {
                    title: 'HVAC Replacement',
                    image: 'https://hadiman-next.vercel.app/images/services/3-3.jpg',
                    icon: 'fa-solid fa-wrench',
                    description:
                        "Full system upgrade with energy-efficient units. 0% financing available, same-week installation."
                },
                {
                    title: 'Heat Pump Services',
                    image: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    icon: 'fa-solid fa-temperature-high',
                    description:
                        'Install, repair, or replace heat pumps. Year-round efficiency — one system heats and cools.'
                },
                {
                    title: 'Maintenance Plans',
                    image: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Annual tune-ups that prevent breakdowns, extend system life, and keep your warranty valid.'
                },
                {
                    title: 'Indoor Air Quality',
                    image: 'https://hadiman-next.vercel.app/images/services/3-2.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'Air purifiers, humidifiers, UV systems, and duct cleaning for healthier home air.'
                }, {
                    title: 'Smart Thermostats',
                    image: 'https://hadiman-next.vercel.app/images/services/3-3.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Nest, Ecobee, or Honeywell — installed and configured to cut energy bills by up to 23%. '
                },
                {
                    title: '24/7 Emergency Service',
                    image: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'HVAC failure at 2am? We answer every call. No after-hours surcharge for members.'
                }
            ]
        },

        siding: {
            tag: 'WHAT WE DO?',
            title: 'Complete Exterior Solutions — From Repair to Full Replacement',
            description:
                " Whether you're replacing storm-damaged panels, upgrading your entire exterior, or bundling siding with windows and gutters for maximum value, our certified crew delivers lasting results.",
            buttonText: 'View All Services',

            services: [
                {
                    title: 'Vinyl Siding ',
                    image: 'https://hadiman-next.vercel.app/images/services/2-1.jpg',
                    icon: 'fa-solid fa-faucet-drip',
                    description:
                        'Cost-effective, low-maintenance, and available in 100+ colors. Lifetime fade and impact warranty on premium lines.'
                },
                {
                    title: 'Fiber Cement Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-2.jpg',
                    icon: 'fa-solid fa-toilet',
                    description:
                        'James Hardie and similar — fire-resistant, rot-proof, and virtually maintenance-free. 50-year material warranty.'
                },
                {
                    title: 'Engineered Wood Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-3.jpg',
                    icon: 'fa-solid fa-wrench',
                    description:
                        "LP SmartSide and similar — the look of real wood with superior durability. Impact-resistant, paintable, 50-year warranty."
                },
                {
                    title: 'Insulated Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-4.jpg',
                    icon: 'fa-solid fa-temperature-high',
                    description:
                        'Foam-backed panels that eliminate thermal bridging, reduce drafts, and cut energy bills by up to 20%.'
                },
                {
                    title: 'Siding Repair',
                    image: 'https://hadiman-next.vercel.app/images/services/2-5.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Cracked, warped, or storm-damaged panels repaired with matched materials. Insurance documentation included.'
                },
                {
                    title: 'Storm Damage Replacement',
                    image: 'https://hadiman-next.vercel.app/images/services/2-6.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'Fast response to hail and wind damage. Full insurance claim assistance — we handle the paperwork.'
                },
                {
                    title: 'Trim & Soffit / Fascia',
                    image: 'https://hadiman-next.vercel.app/images/services/2-5.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Aluminum or PVC trim, soffits, and fascia to complete the exterior. Color-matched to your new siding.'
                },
                {
                    title: 'Siding + Windows Bundle',
                    image: 'https://hadiman-next.vercel.app/images/services/2-6.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'Replace siding and windows in one project for maximum savings — bundled projects are 2–3x the value and our installers are already there.'
                }
            ]
        },
        
        kitchen: {
            tag: 'WHAT WE DO?',
            title: 'Complete Exterior Solutions — From Repair to Full Replacement',
            description:
                " Whether you're replacing storm-damaged panels, upgrading your entire exterior, or bundling siding with windows and gutters for maximum value, our certified crew delivers lasting results.",
            buttonText: 'View All Services',

            services: [
                {
                    title: 'Vinyl Siding ',
                    image: 'https://hadiman-next.vercel.app/images/services/2-1.jpg',
                    icon: 'fa-solid fa-faucet-drip',
                    description:
                        'Cost-effective, low-maintenance, and available in 100+ colors. Lifetime fade and impact warranty on premium lines.'
                },
                {
                    title: 'Fiber Cement Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-2.jpg',
                    icon: 'fa-solid fa-toilet',
                    description:
                        'James Hardie and similar — fire-resistant, rot-proof, and virtually maintenance-free. 50-year material warranty.'
                },
                {
                    title: 'Engineered Wood Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-3.jpg',
                    icon: 'fa-solid fa-wrench',
                    description:
                        "LP SmartSide and similar — the look of real wood with superior durability. Impact-resistant, paintable, 50-year warranty."
                },
                {
                    title: 'Insulated Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-4.jpg',
                    icon: 'fa-solid fa-temperature-high',
                    description:
                        'Foam-backed panels that eliminate thermal bridging, reduce drafts, and cut energy bills by up to 20%.'
                },
                {
                    title: 'Siding Repair',
                    image: 'https://hadiman-next.vercel.app/images/services/2-5.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Cracked, warped, or storm-damaged panels repaired with matched materials. Insurance documentation included.'
                },
                {
                    title: 'Storm Damage Replacement',
                    image: 'https://hadiman-next.vercel.app/images/services/2-6.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'Fast response to hail and wind damage. Full insurance claim assistance — we handle the paperwork.'
                },
                {
                    title: 'Trim & Soffit / Fascia',
                    image: 'https://hadiman-next.vercel.app/images/services/2-5.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Aluminum or PVC trim, soffits, and fascia to complete the exterior. Color-matched to your new siding.'
                },
                {
                    title: 'Siding + Windows Bundle',
                    image: 'https://hadiman-next.vercel.app/images/services/2-6.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'Replace siding and windows in one project for maximum savings — bundled projects are 2–3x the value and our installers are already there.'
                }
            ]
        },

        plumbing: {
            tag: 'WHAT WE DO?',
            title: 'Complete Exterior Solutions — From Repair to Full Replacement',
            description:
                " Whether you're replacing storm-damaged panels, upgrading your entire exterior, or bundling siding with windows and gutters for maximum value, our certified crew delivers lasting results.",
            buttonText: 'View All Services',

            services: [
                {
                    title: 'Vinyl Siding ',
                    image: 'https://hadiman-next.vercel.app/images/services/2-1.jpg',
                    icon: 'fa-solid fa-faucet-drip',
                    description:
                        'Cost-effective, low-maintenance, and available in 100+ colors. Lifetime fade and impact warranty on premium lines.'
                },
                {
                    title: 'Fiber Cement Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-2.jpg',
                    icon: 'fa-solid fa-toilet',
                    description:
                        'James Hardie and similar — fire-resistant, rot-proof, and virtually maintenance-free. 50-year material warranty.'
                },
                {
                    title: 'Engineered Wood Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-3.jpg',
                    icon: 'fa-solid fa-wrench',
                    description:
                        "LP SmartSide and similar — the look of real wood with superior durability. Impact-resistant, paintable, 50-year warranty."
                },
                {
                    title: 'Insulated Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-4.jpg',
                    icon: 'fa-solid fa-temperature-high',
                    description:
                        'Foam-backed panels that eliminate thermal bridging, reduce drafts, and cut energy bills by up to 20%.'
                },
                {
                    title: 'Siding Repair',
                    image: 'https://hadiman-next.vercel.app/images/services/2-5.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Cracked, warped, or storm-damaged panels repaired with matched materials. Insurance documentation included.'
                },
                {
                    title: 'Storm Damage Replacement',
                    image: 'https://hadiman-next.vercel.app/images/services/2-6.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'Fast response to hail and wind damage. Full insurance claim assistance — we handle the paperwork.'
                },
                {
                    title: 'Trim & Soffit / Fascia',
                    image: 'https://hadiman-next.vercel.app/images/services/2-5.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Aluminum or PVC trim, soffits, and fascia to complete the exterior. Color-matched to your new siding.'
                },
                {
                    title: 'Siding + Windows Bundle',
                    image: 'https://hadiman-next.vercel.app/images/services/2-6.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'Replace siding and windows in one project for maximum savings — bundled projects are 2–3x the value and our installers are already there.'
                }
            ]
        },

        door: {
            tag: 'WHAT WE DO?',
            title: 'Complete Exterior Solutions — From Repair to Full Replacement',
            description:
                " Whether you're replacing storm-damaged panels, upgrading your entire exterior, or bundling siding with windows and gutters for maximum value, our certified crew delivers lasting results.",
            buttonText: 'View All Services',

            services: [
                {
                    title: 'Vinyl Siding ',
                    image: 'https://hadiman-next.vercel.app/images/services/2-1.jpg',
                    icon: 'fa-solid fa-faucet-drip',
                    description:
                        'Cost-effective, low-maintenance, and available in 100+ colors. Lifetime fade and impact warranty on premium lines.'
                },
                {
                    title: 'Fiber Cement Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-2.jpg',
                    icon: 'fa-solid fa-toilet',
                    description:
                        'James Hardie and similar — fire-resistant, rot-proof, and virtually maintenance-free. 50-year material warranty.'
                },
                {
                    title: 'Engineered Wood Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-3.jpg',
                    icon: 'fa-solid fa-wrench',
                    description:
                        "LP SmartSide and similar — the look of real wood with superior durability. Impact-resistant, paintable, 50-year warranty."
                },
                {
                    title: 'Insulated Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-4.jpg',
                    icon: 'fa-solid fa-temperature-high',
                    description:
                        'Foam-backed panels that eliminate thermal bridging, reduce drafts, and cut energy bills by up to 20%.'
                },
                {
                    title: 'Siding Repair',
                    image: 'https://hadiman-next.vercel.app/images/services/2-5.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Cracked, warped, or storm-damaged panels repaired with matched materials. Insurance documentation included.'
                },
                {
                    title: 'Storm Damage Replacement',
                    image: 'https://hadiman-next.vercel.app/images/services/2-6.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'Fast response to hail and wind damage. Full insurance claim assistance — we handle the paperwork.'
                },
                {
                    title: 'Trim & Soffit / Fascia',
                    image: 'https://hadiman-next.vercel.app/images/services/2-5.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Aluminum or PVC trim, soffits, and fascia to complete the exterior. Color-matched to your new siding.'
                },
                {
                    title: 'Siding + Windows Bundle',
                    image: 'https://hadiman-next.vercel.app/images/services/2-6.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'Replace siding and windows in one project for maximum savings — bundled projects are 2–3x the value and our installers are already there.'
                }
            ]
        },

        flooring: {
            tag: 'WHAT WE DO?',
            title: 'Complete Exterior Solutions — From Repair to Full Replacement',
            description:
                " Whether you're replacing storm-damaged panels, upgrading your entire exterior, or bundling siding with windows and gutters for maximum value, our certified crew delivers lasting results.",
            buttonText: 'View All Services',

            services: [
                {
                    title: 'Vinyl Siding ',
                    image: 'https://hadiman-next.vercel.app/images/services/2-1.jpg',
                    icon: 'fa-solid fa-faucet-drip',
                    description:
                        'Cost-effective, low-maintenance, and available in 100+ colors. Lifetime fade and impact warranty on premium lines.'
                },
                {
                    title: 'Fiber Cement Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-2.jpg',
                    icon: 'fa-solid fa-toilet',
                    description:
                        'James Hardie and similar — fire-resistant, rot-proof, and virtually maintenance-free. 50-year material warranty.'
                },
                {
                    title: 'Engineered Wood Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-3.jpg',
                    icon: 'fa-solid fa-wrench',
                    description:
                        "LP SmartSide and similar — the look of real wood with superior durability. Impact-resistant, paintable, 50-year warranty."
                },
                {
                    title: 'Insulated Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-4.jpg',
                    icon: 'fa-solid fa-temperature-high',
                    description:
                        'Foam-backed panels that eliminate thermal bridging, reduce drafts, and cut energy bills by up to 20%.'
                },
                {
                    title: 'Siding Repair',
                    image: 'https://hadiman-next.vercel.app/images/services/2-5.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Cracked, warped, or storm-damaged panels repaired with matched materials. Insurance documentation included.'
                },
                {
                    title: 'Storm Damage Replacement',
                    image: 'https://hadiman-next.vercel.app/images/services/2-6.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'Fast response to hail and wind damage. Full insurance claim assistance — we handle the paperwork.'
                },
                {
                    title: 'Trim & Soffit / Fascia',
                    image: 'https://hadiman-next.vercel.app/images/services/2-5.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Aluminum or PVC trim, soffits, and fascia to complete the exterior. Color-matched to your new siding.'
                },
                {
                    title: 'Siding + Windows Bundle',
                    image: 'https://hadiman-next.vercel.app/images/services/2-6.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'Replace siding and windows in one project for maximum savings — bundled projects are 2–3x the value and our installers are already there.'
                }
            ]
        },

        gutter: {
            tag: 'WHAT WE DO?',
            title: 'Complete Exterior Solutions — From Repair to Full Replacement',
            description:
                " Whether you're replacing storm-damaged panels, upgrading your entire exterior, or bundling siding with windows and gutters for maximum value, our certified crew delivers lasting results.",
            buttonText: 'View All Services',

            services: [
                {
                    title: 'Vinyl Siding ',
                    image: 'https://hadiman-next.vercel.app/images/services/2-1.jpg',
                    icon: 'fa-solid fa-faucet-drip',
                    description:
                        'Cost-effective, low-maintenance, and available in 100+ colors. Lifetime fade and impact warranty on premium lines.'
                },
                {
                    title: 'Fiber Cement Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-2.jpg',
                    icon: 'fa-solid fa-toilet',
                    description:
                        'James Hardie and similar — fire-resistant, rot-proof, and virtually maintenance-free. 50-year material warranty.'
                },
                {
                    title: 'Engineered Wood Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-3.jpg',
                    icon: 'fa-solid fa-wrench',
                    description:
                        "LP SmartSide and similar — the look of real wood with superior durability. Impact-resistant, paintable, 50-year warranty."
                },
                {
                    title: 'Insulated Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-4.jpg',
                    icon: 'fa-solid fa-temperature-high',
                    description:
                        'Foam-backed panels that eliminate thermal bridging, reduce drafts, and cut energy bills by up to 20%.'
                },
                {
                    title: 'Siding Repair',
                    image: 'https://hadiman-next.vercel.app/images/services/2-5.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Cracked, warped, or storm-damaged panels repaired with matched materials. Insurance documentation included.'
                },
                {
                    title: 'Storm Damage Replacement',
                    image: 'https://hadiman-next.vercel.app/images/services/2-6.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'Fast response to hail and wind damage. Full insurance claim assistance — we handle the paperwork.'
                },
                {
                    title: 'Trim & Soffit / Fascia',
                    image: 'https://hadiman-next.vercel.app/images/services/2-5.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Aluminum or PVC trim, soffits, and fascia to complete the exterior. Color-matched to your new siding.'
                },
                {
                    title: 'Siding + Windows Bundle',
                    image: 'https://hadiman-next.vercel.app/images/services/2-6.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'Replace siding and windows in one project for maximum savings — bundled projects are 2–3x the value and our installers are already there.'
                }
            ]
        },

        fencing: {
            tag: 'WHAT WE DO?',
            title: 'Complete Exterior Solutions — From Repair to Full Replacement',
            description:
                " Whether you're replacing storm-damaged panels, upgrading your entire exterior, or bundling siding with windows and gutters for maximum value, our certified crew delivers lasting results.",
            buttonText: 'View All Services',

            services: [
                {
                    title: 'Vinyl Siding ',
                    image: 'https://hadiman-next.vercel.app/images/services/2-1.jpg',
                    icon: 'fa-solid fa-faucet-drip',
                    description:
                        'Cost-effective, low-maintenance, and available in 100+ colors. Lifetime fade and impact warranty on premium lines.'
                },
                {
                    title: 'Fiber Cement Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-2.jpg',
                    icon: 'fa-solid fa-toilet',
                    description:
                        'James Hardie and similar — fire-resistant, rot-proof, and virtually maintenance-free. 50-year material warranty.'
                },
                {
                    title: 'Engineered Wood Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-3.jpg',
                    icon: 'fa-solid fa-wrench',
                    description:
                        "LP SmartSide and similar — the look of real wood with superior durability. Impact-resistant, paintable, 50-year warranty."
                },
                {
                    title: 'Insulated Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-4.jpg',
                    icon: 'fa-solid fa-temperature-high',
                    description:
                        'Foam-backed panels that eliminate thermal bridging, reduce drafts, and cut energy bills by up to 20%.'
                },
                {
                    title: 'Siding Repair',
                    image: 'https://hadiman-next.vercel.app/images/services/2-5.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Cracked, warped, or storm-damaged panels repaired with matched materials. Insurance documentation included.'
                },
                {
                    title: 'Storm Damage Replacement',
                    image: 'https://hadiman-next.vercel.app/images/services/2-6.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'Fast response to hail and wind damage. Full insurance claim assistance — we handle the paperwork.'
                },
                {
                    title: 'Trim & Soffit / Fascia',
                    image: 'https://hadiman-next.vercel.app/images/services/2-5.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Aluminum or PVC trim, soffits, and fascia to complete the exterior. Color-matched to your new siding.'
                },
                {
                    title: 'Siding + Windows Bundle',
                    image: 'https://hadiman-next.vercel.app/images/services/2-6.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'Replace siding and windows in one project for maximum savings — bundled projects are 2–3x the value and our installers are already there.'
                }
            ]
        },

        solar: {
            tag: 'WHAT WE DO?',
            title: 'Complete Exterior Solutions — From Repair to Full Replacement',
            description:
                " Whether you're replacing storm-damaged panels, upgrading your entire exterior, or bundling siding with windows and gutters for maximum value, our certified crew delivers lasting results.",
            buttonText: 'View All Services',

            services: [
                {
                    title: 'Vinyl Siding ',
                    image: 'https://hadiman-next.vercel.app/images/services/2-1.jpg',
                    icon: 'fa-solid fa-faucet-drip',
                    description:
                        'Cost-effective, low-maintenance, and available in 100+ colors. Lifetime fade and impact warranty on premium lines.'
                },
                {
                    title: 'Fiber Cement Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-2.jpg',
                    icon: 'fa-solid fa-toilet',
                    description:
                        'James Hardie and similar — fire-resistant, rot-proof, and virtually maintenance-free. 50-year material warranty.'
                },
                {
                    title: 'Engineered Wood Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-3.jpg',
                    icon: 'fa-solid fa-wrench',
                    description:
                        "LP SmartSide and similar — the look of real wood with superior durability. Impact-resistant, paintable, 50-year warranty."
                },
                {
                    title: 'Insulated Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-4.jpg',
                    icon: 'fa-solid fa-temperature-high',
                    description:
                        'Foam-backed panels that eliminate thermal bridging, reduce drafts, and cut energy bills by up to 20%.'
                },
                {
                    title: 'Siding Repair',
                    image: 'https://hadiman-next.vercel.app/images/services/2-5.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Cracked, warped, or storm-damaged panels repaired with matched materials. Insurance documentation included.'
                },
                {
                    title: 'Storm Damage Replacement',
                    image: 'https://hadiman-next.vercel.app/images/services/2-6.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'Fast response to hail and wind damage. Full insurance claim assistance — we handle the paperwork.'
                },
                {
                    title: 'Trim & Soffit / Fascia',
                    image: 'https://hadiman-next.vercel.app/images/services/2-5.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Aluminum or PVC trim, soffits, and fascia to complete the exterior. Color-matched to your new siding.'
                },
                {
                    title: 'Siding + Windows Bundle',
                    image: 'https://hadiman-next.vercel.app/images/services/2-6.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'Replace siding and windows in one project for maximum savings — bundled projects are 2–3x the value and our installers are already there.'
                }
            ]
        },

        homesecurity: {
            tag: 'WHAT WE DO?',
            title: 'Complete Exterior Solutions — From Repair to Full Replacement',
            description:
                " Whether you're replacing storm-damaged panels, upgrading your entire exterior, or bundling siding with windows and gutters for maximum value, our certified crew delivers lasting results.",
            buttonText: 'View All Services',

            services: [
                {
                    title: 'Vinyl Siding ',
                    image: 'https://hadiman-next.vercel.app/images/services/2-1.jpg',
                    icon: 'fa-solid fa-faucet-drip',
                    description:
                        'Cost-effective, low-maintenance, and available in 100+ colors. Lifetime fade and impact warranty on premium lines.'
                },
                {
                    title: 'Fiber Cement Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-2.jpg',
                    icon: 'fa-solid fa-toilet',
                    description:
                        'James Hardie and similar — fire-resistant, rot-proof, and virtually maintenance-free. 50-year material warranty.'
                },
                {
                    title: 'Engineered Wood Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-3.jpg',
                    icon: 'fa-solid fa-wrench',
                    description:
                        "LP SmartSide and similar — the look of real wood with superior durability. Impact-resistant, paintable, 50-year warranty."
                },
                {
                    title: 'Insulated Siding',
                    image: 'https://hadiman-next.vercel.app/images/services/2-4.jpg',
                    icon: 'fa-solid fa-temperature-high',
                    description:
                        'Foam-backed panels that eliminate thermal bridging, reduce drafts, and cut energy bills by up to 20%.'
                },
                {
                    title: 'Siding Repair',
                    image: 'https://hadiman-next.vercel.app/images/services/2-5.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Cracked, warped, or storm-damaged panels repaired with matched materials. Insurance documentation included.'
                },
                {
                    title: 'Storm Damage Replacement',
                    image: 'https://hadiman-next.vercel.app/images/services/2-6.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'Fast response to hail and wind damage. Full insurance claim assistance — we handle the paperwork.'
                },
                {
                    title: 'Trim & Soffit / Fascia',
                    image: 'https://hadiman-next.vercel.app/images/services/2-5.jpg',
                    icon: 'fa-solid fa-screwdriver-wrench',
                    description:
                        'Aluminum or PVC trim, soffits, and fascia to complete the exterior. Color-matched to your new siding.'
                },
                {
                    title: 'Siding + Windows Bundle',
                    image: 'https://hadiman-next.vercel.app/images/services/2-6.jpg',
                    icon: 'fa-solid fa-toolbox',
                    description:
                        'Replace siding and windows in one project for maximum savings — bundled projects are 2–3x the value and our installers are already there.'
                }
            ]
        },
    };

    // *\----------------------------- marquee Content  ------------------------------------\*

    marqueeContent: any = {

        roofing: [
            { title: 'Residential', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Commercial', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Solar-Ready Roofing', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Insurance Claims', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'HOA & Multi-Family', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'New Construction', icon: 'icon fa-solid fa-screwdriver-wrench' }
        ],

        bathroom: [
            { title: 'Full Luxury Remodel', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Budget-Smart Refresh', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Aging-in-Place Solutions', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Guest Bath Makeover', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Rental Property Remodel', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Commercial Restrooms', icon: 'icon fa-solid fa-screwdriver-wrench' }
        ],

        window: [
            { title: 'Energy Efficiency Upgrade', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Full Home Replacement', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Storm Damage Replacement', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Historic & Specialty Windows', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Rental & Investment Property', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'New Construction', icon: 'icon fa-solid fa-screwdriver-wrench' }
        ],

        hvac: [
            { title: 'Residential Repair & Service', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'New System Installation', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Commercial HVAC', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Preventive Maintenance', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Energy Efficiency Upgrades', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'New Construction', icon: 'icon fa-solid fa-screwdriver-wrench' }
        ],

        siding: [
            { title: 'Fiber Cement / Premium', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'ComVinyl / Budget-Friendlymercial', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Storm Damage Claim', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Insulated / Energy Upgrade', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Full Exterior Bundle', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'HOA / Rental Properties', icon: 'icon fa-solid fa-screwdriver-wrench' }
        ],

         kitchen: [
            { title: 'Fiber Cement / Premium', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'ComVinyl / Budget-Friendlymercial', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Storm Damage Claim', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Insulated / Energy Upgrade', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Full Exterior Bundle', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'HOA / Rental Properties', icon: 'icon fa-solid fa-screwdriver-wrench' }
        ],

         plumbing: [
            { title: 'Fiber Cement / Premium', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'ComVinyl / Budget-Friendlymercial', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Storm Damage Claim', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Insulated / Energy Upgrade', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Full Exterior Bundle', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'HOA / Rental Properties', icon: 'icon fa-solid fa-screwdriver-wrench' }
        ],

         door: [
            { title: 'Fiber Cement / Premium', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'ComVinyl / Budget-Friendlymercial', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Storm Damage Claim', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Insulated / Energy Upgrade', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Full Exterior Bundle', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'HOA / Rental Properties', icon: 'icon fa-solid fa-screwdriver-wrench' }
        ],

         flooring: [
            { title: 'Fiber Cement / Premium', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'ComVinyl / Budget-Friendlymercial', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Storm Damage Claim', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Insulated / Energy Upgrade', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Full Exterior Bundle', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'HOA / Rental Properties', icon: 'icon fa-solid fa-screwdriver-wrench' }
        ],

         gutter: [
            { title: 'Fiber Cement / Premium', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'ComVinyl / Budget-Friendlymercial', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Storm Damage Claim', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Insulated / Energy Upgrade', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Full Exterior Bundle', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'HOA / Rental Properties', icon: 'icon fa-solid fa-screwdriver-wrench' }
        ],

         fencing: [
            { title: 'Fiber Cement / Premium', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'ComVinyl / Budget-Friendlymercial', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Storm Damage Claim', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Insulated / Energy Upgrade', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Full Exterior Bundle', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'HOA / Rental Properties', icon: 'icon fa-solid fa-screwdriver-wrench' }
        ],

         solar: [
            { title: 'Fiber Cement / Premium', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'ComVinyl / Budget-Friendlymercial', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Storm Damage Claim', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Insulated / Energy Upgrade', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Full Exterior Bundle', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'HOA / Rental Properties', icon: 'icon fa-solid fa-screwdriver-wrench' }
        ],

         homesecurity: [
            { title: 'Fiber Cement / Premium', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'ComVinyl / Budget-Friendlymercial', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Storm Damage Claim', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Insulated / Energy Upgrade', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'Full Exterior Bundle', icon: 'icon fa-solid fa-screwdriver-wrench' },
            { title: 'HOA / Rental Properties', icon: 'icon fa-solid fa-screwdriver-wrench' }
        ],
    };


    // *\----------------------------- slider Content  ------------------------------------\*

    sliderContent: any = {
        roofing: {
            tag: 'WHAT WE DO?',
            title: "Roofing Solutions Built for Your Property",

            services: [
                {
                    title: 'Residential',
                    img: '../../../../assets/images/home/solutions_1.jpg',
                    desc:
                        'Single-family homes, townhomes, and condos. Asphalt shingles, metal, tile, and flat roofs. Warranty-backed installation — done in a day.'
                },
                {
                    title: 'Commercial',
                    img: '../../../../assets/images/home/solutions_2.jpg',
                    desc:
                        'Flat roofs, TPO, EPDM, and modified bitumen for offices, warehouses, and retail — minimal business disruption.'
                },
                {
                    title: 'Solar-Ready Roofing',
                    img: '../../../../assets/images/home/solutions_3.jpg',
                    desc:
                        'New roof? We install solar-compatible underlayment so your roof is panel-ready from day one.'
                },
                {
                    title: 'Insurance Claims',
                    img: '../../../../assets/images/home/solutions_4.png',
                    desc:
                        'We work directly with your insurance company. Free damage documentation, adjuster meetings, and claims navigation — at no charge.'
                },
                {
                    title: 'HOA & Multi-Family',
                    img: '../../../../assets/images/home/solutions_1.jpg',
                    desc: 'Apartment complexes and HOA communities. Bulk pricing, phased scheduling, and a single point of contact.'
                },
                {
                    title: 'New Construction',
                    img: '../../../../assets/images/home/services_2.jpg',
                    desc: 'Builder partnerships for new homes and developments. On-schedule delivery with no compromise on material quality.'
                }
            ]
        },

        bathroom: {
            tag: 'WHAT WE DO?',
            title: "Bathroom Solutions Tailored to Your Situation",

            services: [
                {
                    title: 'Full Luxury Remodel',
                    img: 'https://hadiman-next.vercel.app/images/services/2-1.jpg',
                    desc:
                        'Master baths with heated floors, frameless glass, freestanding tubs, and custom tile work. Premium materials, flawless execution.'
                },
                {
                    title: 'Budget-Smart Refresh',
                    img: 'https://hadiman-next.vercel.app/images/services/2-2.jpg',
                    desc:
                        'Maximum visual impact for your budget. We identify the upgrades that deliver the biggest transformation per dollar.'
                },
                {
                    title: 'Aging-in-Place Solutions',
                    img: 'https://hadiman-next.vercel.app/images/services/2-3.jpg',
                    desc:
                        'Walk-in tubs, barrier-free showers, grab bars, and non-slip flooring. Safe, beautiful, and ADA-compliant.'
                },
                {
                    title: 'Guest Bath Makeover',
                    img: 'https://hadiman-next.vercel.app/images/services/2-4.jpg',
                    desc:
                        'Fast, affordable updates to secondary bathrooms — new vanity, tile, fixtures, and paint. Done in days.'
                },
                {
                    title: 'Rental Property Remodel',
                    img: 'https://hadiman-next.vercel.app/images/services/2-5.jpg',
                    desc: 'Durable, tenant-proof upgrades that increase rental value and reduce maintenance. Bulk pricing available.'
                },
                {
                    title: 'Commercial Restrooms',
                    img: 'https://hadiman-next.vercel.app/images/services/2-6.jpg',
                    desc: 'ADA-compliant commercial restroom build-outs and renovations for offices, clinics, and retail spaces.'
                }
            ]
        },

        window: {
            tag: 'WHAT WE DO?',
            title: "HVAC Solutions Tailored to Your Situation",

            services: [
                {
                    title: 'Energy Efficiency Upgrade',
                    img: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    desc:
                        'Triple-pane or Low-E glass that cuts heating and cooling bills by up to 30%. ENERGY STAR certified. ROI in 3–7 years.'
                },
                {
                    title: 'Full Home Replacement',
                    img: 'https://hadiman-next.vercel.app/images/services/3-2.jpg',
                    desc:
                        "Replace every window in a single project. Best pricing per unit, consistent look throughout, one installation crew visit."
                },
                {
                    title: 'Storm Damage Replacement',
                    img: 'https://hadiman-next.vercel.app/images/services/3-3.jpg',
                    desc:
                        'Broken or damaged windows repaired or replaced fast. We assist with insurance documentation and claims at no extra charge.'
                },
                {
                    title: 'Historic & Specialty Windows',
                    img: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    desc:
                        'Wood, aluminum-clad, or custom profiles for older homes. We match existing architecture while upgrading performance.'
                },
                {
                    title: 'Rental & Investment Property',
                    img: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    desc: 'Durable, low-maintenance windows that increase property value and rental appeal. Bulk and multi-unit pricing available.'
                },
                {
                    title: 'New Construction',
                    img: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    desc: 'Builder partnerships for new homes. Code-compliant, on-schedule window installation with full documentation. '
                }
            ]
        },

        hvac: {
            tag: 'WHAT WE DO?',
            title: "HVAC Solutions Tailored to Your Situation",

            services: [
                {
                    title: 'Residential Repair & Service',
                    img: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    desc:
                        'Homeowners across [City]. Same-day repairs, honest diagnostics, no-pressure options. We fix it right the first time.'
                },
                {
                    title: 'New System Installation',
                    img: 'https://hadiman-next.vercel.app/images/services/3-2.jpg',
                    desc:
                        'Upgrading AC, furnace, or full HVAC. Energy-efficient units, 0% financing, same-week installation by certified techs.'
                },
                {
                    title: 'Commercial HVAC',
                    img: 'https://hadiman-next.vercel.app/images/services/3-3.jpg',
                    desc:
                        'Offices, retail, restaurants, and warehouses. Planned maintenance contracts and emergency response — minimal downtime.'
                },
                {
                    title: 'Preventive Maintenance',
                    img: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    desc:
                        'Members get priority scheduling, 15% off repairs, and annual tune-ups that prevent 90% of emergency breakdowns.'
                },
                {
                    title: 'Energy Efficiency Upgrades',
                    img: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    desc: 'High-SEER systems, heat pumps, smart thermostats, and insulation audits — lower bills guaranteed.'
                },
                {
                    title: 'New Construction',
                    img: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    desc: 'Builder and contractor partnerships. Code-compliant HVAC design, installation, and inspection — on schedule.'
                }
            ]
        },

        siding: {
            tag: 'WHAT WE DO?',
            title: "Siding That Fits Your Home, Your Climate, and Your Budget",

            services: [
                {
                    title: 'Fiber Cement / Premium',
                    img: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    desc:
                        'James Hardie or LP SmartSide for homeowners who want the best — rot-proof, fire-resistant, 50-year warranty. The last siding your home will ever need.'
                },
                {
                    title: 'Vinyl / Budget-Friendly',
                    img: 'https://hadiman-next.vercel.app/images/services/3-2.jpg',
                    desc:
                        'Premium vinyl with a lifetime warranty. The most affordable path to a dramatically improved exterior. 100+ color options.'
                },
                {
                    title: 'Storm Damage Claim',
                    img: 'https://hadiman-next.vercel.app/images/services/3-3.jpg',
                    desc:
                        'Full insurance claim assistance from inspection to installation. We document damage, meet your adjuster, and ensure maximum payout.'
                },
                {
                    title: 'Insulated / Energy Upgrade',
                    img: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    desc:
                        'Foam-backed insulated siding reduces heat transfer and drafts. Pairs with new windows for whole-envelope energy efficiency.'
                },
                {
                    title: 'Full Exterior Bundle',
                    img: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    desc: 'Siding + windows + gutters replaced in one project. Maximum value, single crew, one point of contact from start to finish.'
                },
                {
                    title: 'HOA / Rental Properties',
                    img: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    desc: 'HOA-compliant color and material selection with documentation. Bulk pricing for rental portfolios and multi-unit properties.'
                }
            ]
        },

        kitchen: {
            tag: 'WHAT WE DO?',
            title: "Siding That Fits Your Home, Your Climate, and Your Budget",

            services: [
                {
                    title: 'Fiber Cement / Premium',
                    img: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    desc:
                        'James Hardie or LP SmartSide for homeowners who want the best — rot-proof, fire-resistant, 50-year warranty. The last siding your home will ever need.'
                },
                {
                    title: 'Vinyl / Budget-Friendly',
                    img: 'https://hadiman-next.vercel.app/images/services/3-2.jpg',
                    desc:
                        'Premium vinyl with a lifetime warranty. The most affordable path to a dramatically improved exterior. 100+ color options.'
                },
                {
                    title: 'Storm Damage Claim',
                    img: 'https://hadiman-next.vercel.app/images/services/3-3.jpg',
                    desc:
                        'Full insurance claim assistance from inspection to installation. We document damage, meet your adjuster, and ensure maximum payout.'
                },
                {
                    title: 'Insulated / Energy Upgrade',
                    img: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    desc:
                        'Foam-backed insulated siding reduces heat transfer and drafts. Pairs with new windows for whole-envelope energy efficiency.'
                },
                {
                    title: 'Full Exterior Bundle',
                    img: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    desc: 'Siding + windows + gutters replaced in one project. Maximum value, single crew, one point of contact from start to finish.'
                },
                {
                    title: 'HOA / Rental Properties',
                    img: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    desc: 'HOA-compliant color and material selection with documentation. Bulk pricing for rental portfolios and multi-unit properties.'
                }
            ]
        },

        plumbing: {
            tag: 'WHAT WE DO?',
            title: "Siding That Fits Your Home, Your Climate, and Your Budget",

            services: [
                {
                    title: 'Fiber Cement / Premium',
                    img: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    desc:
                        'James Hardie or LP SmartSide for homeowners who want the best — rot-proof, fire-resistant, 50-year warranty. The last siding your home will ever need.'
                },
                {
                    title: 'Vinyl / Budget-Friendly',
                    img: 'https://hadiman-next.vercel.app/images/services/3-2.jpg',
                    desc:
                        'Premium vinyl with a lifetime warranty. The most affordable path to a dramatically improved exterior. 100+ color options.'
                },
                {
                    title: 'Storm Damage Claim',
                    img: 'https://hadiman-next.vercel.app/images/services/3-3.jpg',
                    desc:
                        'Full insurance claim assistance from inspection to installation. We document damage, meet your adjuster, and ensure maximum payout.'
                },
                {
                    title: 'Insulated / Energy Upgrade',
                    img: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    desc:
                        'Foam-backed insulated siding reduces heat transfer and drafts. Pairs with new windows for whole-envelope energy efficiency.'
                },
                {
                    title: 'Full Exterior Bundle',
                    img: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    desc: 'Siding + windows + gutters replaced in one project. Maximum value, single crew, one point of contact from start to finish.'
                },
                {
                    title: 'HOA / Rental Properties',
                    img: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    desc: 'HOA-compliant color and material selection with documentation. Bulk pricing for rental portfolios and multi-unit properties.'
                }
            ]
        },

        door: {
            tag: 'WHAT WE DO?',
            title: "Siding That Fits Your Home, Your Climate, and Your Budget",

            services: [
                {
                    title: 'Fiber Cement / Premium',
                    img: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    desc:
                        'James Hardie or LP SmartSide for homeowners who want the best — rot-proof, fire-resistant, 50-year warranty. The last siding your home will ever need.'
                },
                {
                    title: 'Vinyl / Budget-Friendly',
                    img: 'https://hadiman-next.vercel.app/images/services/3-2.jpg',
                    desc:
                        'Premium vinyl with a lifetime warranty. The most affordable path to a dramatically improved exterior. 100+ color options.'
                },
                {
                    title: 'Storm Damage Claim',
                    img: 'https://hadiman-next.vercel.app/images/services/3-3.jpg',
                    desc:
                        'Full insurance claim assistance from inspection to installation. We document damage, meet your adjuster, and ensure maximum payout.'
                },
                {
                    title: 'Insulated / Energy Upgrade',
                    img: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    desc:
                        'Foam-backed insulated siding reduces heat transfer and drafts. Pairs with new windows for whole-envelope energy efficiency.'
                },
                {
                    title: 'Full Exterior Bundle',
                    img: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    desc: 'Siding + windows + gutters replaced in one project. Maximum value, single crew, one point of contact from start to finish.'
                },
                {
                    title: 'HOA / Rental Properties',
                    img: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    desc: 'HOA-compliant color and material selection with documentation. Bulk pricing for rental portfolios and multi-unit properties.'
                }
            ]
        },

        flooring: {
            tag: 'WHAT WE DO?',
            title: "Siding That Fits Your Home, Your Climate, and Your Budget",

            services: [
                {
                    title: 'Fiber Cement / Premium',
                    img: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    desc:
                        'James Hardie or LP SmartSide for homeowners who want the best — rot-proof, fire-resistant, 50-year warranty. The last siding your home will ever need.'
                },
                {
                    title: 'Vinyl / Budget-Friendly',
                    img: 'https://hadiman-next.vercel.app/images/services/3-2.jpg',
                    desc:
                        'Premium vinyl with a lifetime warranty. The most affordable path to a dramatically improved exterior. 100+ color options.'
                },
                {
                    title: 'Storm Damage Claim',
                    img: 'https://hadiman-next.vercel.app/images/services/3-3.jpg',
                    desc:
                        'Full insurance claim assistance from inspection to installation. We document damage, meet your adjuster, and ensure maximum payout.'
                },
                {
                    title: 'Insulated / Energy Upgrade',
                    img: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    desc:
                        'Foam-backed insulated siding reduces heat transfer and drafts. Pairs with new windows for whole-envelope energy efficiency.'
                },
                {
                    title: 'Full Exterior Bundle',
                    img: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    desc: 'Siding + windows + gutters replaced in one project. Maximum value, single crew, one point of contact from start to finish.'
                },
                {
                    title: 'HOA / Rental Properties',
                    img: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    desc: 'HOA-compliant color and material selection with documentation. Bulk pricing for rental portfolios and multi-unit properties.'
                }
            ]
        },

        gutter: {
            tag: 'WHAT WE DO?',
            title: "Siding That Fits Your Home, Your Climate, and Your Budget",

            services: [
                {
                    title: 'Fiber Cement / Premium',
                    img: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    desc:
                        'James Hardie or LP SmartSide for homeowners who want the best — rot-proof, fire-resistant, 50-year warranty. The last siding your home will ever need.'
                },
                {
                    title: 'Vinyl / Budget-Friendly',
                    img: 'https://hadiman-next.vercel.app/images/services/3-2.jpg',
                    desc:
                        'Premium vinyl with a lifetime warranty. The most affordable path to a dramatically improved exterior. 100+ color options.'
                },
                {
                    title: 'Storm Damage Claim',
                    img: 'https://hadiman-next.vercel.app/images/services/3-3.jpg',
                    desc:
                        'Full insurance claim assistance from inspection to installation. We document damage, meet your adjuster, and ensure maximum payout.'
                },
                {
                    title: 'Insulated / Energy Upgrade',
                    img: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    desc:
                        'Foam-backed insulated siding reduces heat transfer and drafts. Pairs with new windows for whole-envelope energy efficiency.'
                },
                {
                    title: 'Full Exterior Bundle',
                    img: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    desc: 'Siding + windows + gutters replaced in one project. Maximum value, single crew, one point of contact from start to finish.'
                },
                {
                    title: 'HOA / Rental Properties',
                    img: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    desc: 'HOA-compliant color and material selection with documentation. Bulk pricing for rental portfolios and multi-unit properties.'
                }
            ]
        },

        fencing: {
            tag: 'WHAT WE DO?',
            title: "Siding That Fits Your Home, Your Climate, and Your Budget",

            services: [
                {
                    title: 'Fiber Cement / Premium',
                    img: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    desc:
                        'James Hardie or LP SmartSide for homeowners who want the best — rot-proof, fire-resistant, 50-year warranty. The last siding your home will ever need.'
                },
                {
                    title: 'Vinyl / Budget-Friendly',
                    img: 'https://hadiman-next.vercel.app/images/services/3-2.jpg',
                    desc:
                        'Premium vinyl with a lifetime warranty. The most affordable path to a dramatically improved exterior. 100+ color options.'
                },
                {
                    title: 'Storm Damage Claim',
                    img: 'https://hadiman-next.vercel.app/images/services/3-3.jpg',
                    desc:
                        'Full insurance claim assistance from inspection to installation. We document damage, meet your adjuster, and ensure maximum payout.'
                },
                {
                    title: 'Insulated / Energy Upgrade',
                    img: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    desc:
                        'Foam-backed insulated siding reduces heat transfer and drafts. Pairs with new windows for whole-envelope energy efficiency.'
                },
                {
                    title: 'Full Exterior Bundle',
                    img: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    desc: 'Siding + windows + gutters replaced in one project. Maximum value, single crew, one point of contact from start to finish.'
                },
                {
                    title: 'HOA / Rental Properties',
                    img: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    desc: 'HOA-compliant color and material selection with documentation. Bulk pricing for rental portfolios and multi-unit properties.'
                }
            ]
        },

        solar: {
            tag: 'WHAT WE DO?',
            title: "Siding That Fits Your Home, Your Climate, and Your Budget",

            services: [
                {
                    title: 'Fiber Cement / Premium',
                    img: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    desc:
                        'James Hardie or LP SmartSide for homeowners who want the best — rot-proof, fire-resistant, 50-year warranty. The last siding your home will ever need.'
                },
                {
                    title: 'Vinyl / Budget-Friendly',
                    img: 'https://hadiman-next.vercel.app/images/services/3-2.jpg',
                    desc:
                        'Premium vinyl with a lifetime warranty. The most affordable path to a dramatically improved exterior. 100+ color options.'
                },
                {
                    title: 'Storm Damage Claim',
                    img: 'https://hadiman-next.vercel.app/images/services/3-3.jpg',
                    desc:
                        'Full insurance claim assistance from inspection to installation. We document damage, meet your adjuster, and ensure maximum payout.'
                },
                {
                    title: 'Insulated / Energy Upgrade',
                    img: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    desc:
                        'Foam-backed insulated siding reduces heat transfer and drafts. Pairs with new windows for whole-envelope energy efficiency.'
                },
                {
                    title: 'Full Exterior Bundle',
                    img: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    desc: 'Siding + windows + gutters replaced in one project. Maximum value, single crew, one point of contact from start to finish.'
                },
                {
                    title: 'HOA / Rental Properties',
                    img: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    desc: 'HOA-compliant color and material selection with documentation. Bulk pricing for rental portfolios and multi-unit properties.'
                }
            ]
        },

        homesecurity: {
            tag: 'WHAT WE DO?',
            title: "Siding That Fits Your Home, Your Climate, and Your Budget",

            services: [
                {
                    title: 'Fiber Cement / Premium',
                    img: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    desc:
                        'James Hardie or LP SmartSide for homeowners who want the best — rot-proof, fire-resistant, 50-year warranty. The last siding your home will ever need.'
                },
                {
                    title: 'Vinyl / Budget-Friendly',
                    img: 'https://hadiman-next.vercel.app/images/services/3-2.jpg',
                    desc:
                        'Premium vinyl with a lifetime warranty. The most affordable path to a dramatically improved exterior. 100+ color options.'
                },
                {
                    title: 'Storm Damage Claim',
                    img: 'https://hadiman-next.vercel.app/images/services/3-3.jpg',
                    desc:
                        'Full insurance claim assistance from inspection to installation. We document damage, meet your adjuster, and ensure maximum payout.'
                },
                {
                    title: 'Insulated / Energy Upgrade',
                    img: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    desc:
                        'Foam-backed insulated siding reduces heat transfer and drafts. Pairs with new windows for whole-envelope energy efficiency.'
                },
                {
                    title: 'Full Exterior Bundle',
                    img: 'https://hadiman-next.vercel.app/images/services/3-1.jpg',
                    desc: 'Siding + windows + gutters replaced in one project. Maximum value, single crew, one point of contact from start to finish.'
                },
                {
                    title: 'HOA / Rental Properties',
                    img: 'https://hadiman-next.vercel.app/images/services/3-4.jpg',
                    desc: 'HOA-compliant color and material selection with documentation. Bulk pricing for rental portfolios and multi-unit properties.'
                }
            ]
        },
    };

    // *\----------------------------- comparison Content  ------------------------------------\*

    comparisonContent: any = {

        roofing: {
            tag: 'WHAT WE DO?',
            title: "We Know What's Keeping You Up at Night",

            features: [
                {
                    feature: 'Quote Turnaround',
                    others: '3–5 days',
                    homeyy: 'Same day'
                },
                {
                    feature: 'Response Time',
                    others: 'No guarantee',
                    homeyy: 'Within 2 hours'
                },
                {
                    feature: 'Pricing',
                    others: 'Estimate changes midway',
                    homeyy: 'Fixed, locked-in price'
                },
                {
                    feature: 'Insurance Assistance',
                    others: 'You handle it',
                    homeyy: 'We document & file for you'
                },
                {
                    feature: 'Project Timeline',
                    others: 'Open-ended',
                    homeyy: 'Completion date in writing'
                },
                {
                    feature: 'Crew',
                    others: 'Subcontractors',
                    homeyy: 'Top Local Contractors'
                },
                {
                    feature: 'Warranty',
                    others: '1-year labour only',
                    homeyy: 'Lifetime workmanship warranty'
                },
                {
                    feature: 'Cleanup',
                    others: 'Next-day or skip',
                    homeyy: 'Same-day, zero mess'
                },
                {
                    feature: 'Certification',
                    others: 'Unlisted / unknown',
                    homeyy: 'GAF Master Elite Certified'
                }
            ]
        },

        bathroom: {
            tag: 'WHAT WE DO?',
            title: "Bathroom Renovations Have a Bad Reputation. We're Changing That.",

            features: [
                {
                    feature: 'Quote Turnaround',
                    others: '5–7 days',
                    homeyy: 'Same day'
                },
                {
                    feature: 'Renderings Before Work',
                    others: 'Not provided',
                    homeyy: '3D rendering included'
                },
                {
                    feature: 'Pricing',
                    others: 'Quote changes mid-project',
                    homeyy: 'ixed price — locked in writing '
                },
                {
                    feature: 'Project Duration',
                    others: '3–6 weeks',
                    homeyy: '5–15 business days average'
                },
                {
                    feature: 'Hidden Damage Disclosure',
                    others: 'Billed as discovered',
                    homeyy: 'Pre-construction inspection — disclosed upfront'
                },
                {
                    feature: 'Daily Cleanup ',
                    others: 'End of project only',
                    homeyy: 'Every day, without exception'
                },
                {
                    feature: 'Warranty',
                    others: '1-year workmanship',
                    homeyy: 'Lifetime workmanship warranty'
                },
                {
                    feature: 'Financing',
                    others: 'Not available',
                    homeyy: '0% financing on full remodels'
                },
            ]
        },

        window: {
            tag: 'WHAT WE DO?',
            title: "Window Shopping Is Exhausting. We Make It Simple.",

            features: [
                {
                    feature: 'Emergency Response',
                    others: 'Next available (1–3 days)',
                    homeyy: 'Within 90 minutes'
                },
                {
                    feature: 'Quote Process',
                    others: 'Phone estimate only',
                    homeyy: 'Free on-site diagnostic'
                },
                {
                    feature: 'Pricing',
                    others: 'Surprise charges at invoice',
                    homeyy: 'Upfront flat-rate pricing'
                },
                {
                    feature: 'Technician Certification',
                    others: 'Uncertified / varies',
                    homeyy: 'NATE-Certified techs'
                },
                {
                    feature: 'Repair vs Replace Advice',
                    others: 'Push replacement for margin',
                    homeyy: 'Honest cost comparison — your choice'
                },
                {
                    feature: 'Warranty',
                    others: '90-day parts only',
                    homeyy: '1-year labour + manufacturer warranty'
                },
                {
                    feature: 'Financing',
                    others: 'Not available',
                    homeyy: '0% financing on new systems'
                },
            ]
        },

        hvac: {
            tag: 'WHAT WE DO?',
            title: "We Know What's Keeping You Up at Night",

            features: [
                {
                    feature: 'Emergency Response',
                    others: 'Next available (1–3 days)',
                    homeyy: 'Within 90 minutes'
                },
                {
                    feature: 'Quote Process',
                    others: 'Phone estimate only',
                    homeyy: 'Free on-site diagnostic'
                },
                {
                    feature: 'Pricing',
                    others: 'Surprise charges at invoice',
                    homeyy: 'Upfront flat-rate pricing'
                },
                {
                    feature: 'Technician Certification',
                    others: 'Uncertified / varies',
                    homeyy: 'NATE-Certified techs'
                },
                {
                    feature: 'Repair vs Replace Advice',
                    others: 'Push replacement for margin',
                    homeyy: 'Honest cost comparison — your choice'
                },
                {
                    feature: 'Warranty',
                    others: '90-day parts only',
                    homeyy: '1-year labour + manufacturer warranty'
                },
                {
                    feature: 'Financing',
                    others: 'Not available',
                    homeyy: '0% financing on new systems'
                },
            ]
        },

        siding: {
            tag: 'WHAT WE DO?',
            title: "Siding That Fits Your Home, Your Climate, and Your Budget",

            features: [
                {
                    feature: 'Quote Turnaround',
                    others: '5–7 days',
                    homeyy: 'Same day'
                },
                {
                    feature: 'Material Recommendation',
                    others: 'Push highest-margin product ',
                    homeyy: 'Recommend based on your climate & budget'
                },
                {
                    feature: 'Storm Damage Assistance',
                    others: 'You contact insurance yourself',
                    homeyy: 'Free inspection + full claim assistance'
                },
                {
                    feature: 'HOA Compliance Help',
                    others: 'Not offered',
                    homeyy: 'Full documentation & approval support'
                },
                {
                    feature: 'Bundling',
                    others: 'Siding only',
                    homeyy: 'Siding + windows + gutters in one project'
                },
                {
                    feature: 'Daily Site Cleanup',
                    others: 'End of project only',
                    homeyy: 'Every evening — yard always tidy'
                },
                {
                    feature: 'Financing',
                    others: 'Not available',
                    homeyy: '0% financing on full exterior projects'
                },
            ]
        },

         kitchen: {
            tag: 'WHAT WE DO?',
            title: "Siding That Fits Your Home, Your Climate, and Your Budget",

            features: [
                {
                    feature: 'Quote Turnaround',
                    others: '5–7 days',
                    homeyy: 'Same day'
                },
                {
                    feature: 'Material Recommendation',
                    others: 'Push highest-margin product ',
                    homeyy: 'Recommend based on your climate & budget'
                },
                {
                    feature: 'Storm Damage Assistance',
                    others: 'You contact insurance yourself',
                    homeyy: 'Free inspection + full claim assistance'
                },
                {
                    feature: 'HOA Compliance Help',
                    others: 'Not offered',
                    homeyy: 'Full documentation & approval support'
                },
                {
                    feature: 'Bundling',
                    others: 'Siding only',
                    homeyy: 'Siding + windows + gutters in one project'
                },
                {
                    feature: 'Daily Site Cleanup',
                    others: 'End of project only',
                    homeyy: 'Every evening — yard always tidy'
                },
                {
                    feature: 'Financing',
                    others: 'Not available',
                    homeyy: '0% financing on full exterior projects'
                },
            ]
        },

         plumbing: {
            tag: 'WHAT WE DO?',
            title: "Siding That Fits Your Home, Your Climate, and Your Budget",

            features: [
                {
                    feature: 'Quote Turnaround',
                    others: '5–7 days',
                    homeyy: 'Same day'
                },
                {
                    feature: 'Material Recommendation',
                    others: 'Push highest-margin product ',
                    homeyy: 'Recommend based on your climate & budget'
                },
                {
                    feature: 'Storm Damage Assistance',
                    others: 'You contact insurance yourself',
                    homeyy: 'Free inspection + full claim assistance'
                },
                {
                    feature: 'HOA Compliance Help',
                    others: 'Not offered',
                    homeyy: 'Full documentation & approval support'
                },
                {
                    feature: 'Bundling',
                    others: 'Siding only',
                    homeyy: 'Siding + windows + gutters in one project'
                },
                {
                    feature: 'Daily Site Cleanup',
                    others: 'End of project only',
                    homeyy: 'Every evening — yard always tidy'
                },
                {
                    feature: 'Financing',
                    others: 'Not available',
                    homeyy: '0% financing on full exterior projects'
                },
            ]
        },

         door: {
            tag: 'WHAT WE DO?',
            title: "Siding That Fits Your Home, Your Climate, and Your Budget",

            features: [
                {
                    feature: 'Quote Turnaround',
                    others: '5–7 days',
                    homeyy: 'Same day'
                },
                {
                    feature: 'Material Recommendation',
                    others: 'Push highest-margin product ',
                    homeyy: 'Recommend based on your climate & budget'
                },
                {
                    feature: 'Storm Damage Assistance',
                    others: 'You contact insurance yourself',
                    homeyy: 'Free inspection + full claim assistance'
                },
                {
                    feature: 'HOA Compliance Help',
                    others: 'Not offered',
                    homeyy: 'Full documentation & approval support'
                },
                {
                    feature: 'Bundling',
                    others: 'Siding only',
                    homeyy: 'Siding + windows + gutters in one project'
                },
                {
                    feature: 'Daily Site Cleanup',
                    others: 'End of project only',
                    homeyy: 'Every evening — yard always tidy'
                },
                {
                    feature: 'Financing',
                    others: 'Not available',
                    homeyy: '0% financing on full exterior projects'
                },
            ]
        },

         flooring: {
            tag: 'WHAT WE DO?',
            title: "Siding That Fits Your Home, Your Climate, and Your Budget",

            features: [
                {
                    feature: 'Quote Turnaround',
                    others: '5–7 days',
                    homeyy: 'Same day'
                },
                {
                    feature: 'Material Recommendation',
                    others: 'Push highest-margin product ',
                    homeyy: 'Recommend based on your climate & budget'
                },
                {
                    feature: 'Storm Damage Assistance',
                    others: 'You contact insurance yourself',
                    homeyy: 'Free inspection + full claim assistance'
                },
                {
                    feature: 'HOA Compliance Help',
                    others: 'Not offered',
                    homeyy: 'Full documentation & approval support'
                },
                {
                    feature: 'Bundling',
                    others: 'Siding only',
                    homeyy: 'Siding + windows + gutters in one project'
                },
                {
                    feature: 'Daily Site Cleanup',
                    others: 'End of project only',
                    homeyy: 'Every evening — yard always tidy'
                },
                {
                    feature: 'Financing',
                    others: 'Not available',
                    homeyy: '0% financing on full exterior projects'
                },
            ]
        },

         gutter: {
            tag: 'WHAT WE DO?',
            title: "Siding That Fits Your Home, Your Climate, and Your Budget",

            features: [
                {
                    feature: 'Quote Turnaround',
                    others: '5–7 days',
                    homeyy: 'Same day'
                },
                {
                    feature: 'Material Recommendation',
                    others: 'Push highest-margin product ',
                    homeyy: 'Recommend based on your climate & budget'
                },
                {
                    feature: 'Storm Damage Assistance',
                    others: 'You contact insurance yourself',
                    homeyy: 'Free inspection + full claim assistance'
                },
                {
                    feature: 'HOA Compliance Help',
                    others: 'Not offered',
                    homeyy: 'Full documentation & approval support'
                },
                {
                    feature: 'Bundling',
                    others: 'Siding only',
                    homeyy: 'Siding + windows + gutters in one project'
                },
                {
                    feature: 'Daily Site Cleanup',
                    others: 'End of project only',
                    homeyy: 'Every evening — yard always tidy'
                },
                {
                    feature: 'Financing',
                    others: 'Not available',
                    homeyy: '0% financing on full exterior projects'
                },
            ]
        },

         fencing: {
            tag: 'WHAT WE DO?',
            title: "Siding That Fits Your Home, Your Climate, and Your Budget",

            features: [
                {
                    feature: 'Quote Turnaround',
                    others: '5–7 days',
                    homeyy: 'Same day'
                },
                {
                    feature: 'Material Recommendation',
                    others: 'Push highest-margin product ',
                    homeyy: 'Recommend based on your climate & budget'
                },
                {
                    feature: 'Storm Damage Assistance',
                    others: 'You contact insurance yourself',
                    homeyy: 'Free inspection + full claim assistance'
                },
                {
                    feature: 'HOA Compliance Help',
                    others: 'Not offered',
                    homeyy: 'Full documentation & approval support'
                },
                {
                    feature: 'Bundling',
                    others: 'Siding only',
                    homeyy: 'Siding + windows + gutters in one project'
                },
                {
                    feature: 'Daily Site Cleanup',
                    others: 'End of project only',
                    homeyy: 'Every evening — yard always tidy'
                },
                {
                    feature: 'Financing',
                    others: 'Not available',
                    homeyy: '0% financing on full exterior projects'
                },
            ]
        },

        solar: {
            tag: 'WHAT WE DO?',
            title: "Siding That Fits Your Home, Your Climate, and Your Budget",

            features: [
                {
                    feature: 'Quote Turnaround',
                    others: '5–7 days',
                    homeyy: 'Same day'
                },
                {
                    feature: 'Material Recommendation',
                    others: 'Push highest-margin product ',
                    homeyy: 'Recommend based on your climate & budget'
                },
                {
                    feature: 'Storm Damage Assistance',
                    others: 'You contact insurance yourself',
                    homeyy: 'Free inspection + full claim assistance'
                },
                {
                    feature: 'HOA Compliance Help',
                    others: 'Not offered',
                    homeyy: 'Full documentation & approval support'
                },
                {
                    feature: 'Bundling',
                    others: 'Siding only',
                    homeyy: 'Siding + windows + gutters in one project'
                },
                {
                    feature: 'Daily Site Cleanup',
                    others: 'End of project only',
                    homeyy: 'Every evening — yard always tidy'
                },
                {
                    feature: 'Financing',
                    others: 'Not available',
                    homeyy: '0% financing on full exterior projects'
                },
            ]
        },

         homesecurity: {
            tag: 'WHAT WE DO?',
            title: "Siding That Fits Your Home, Your Climate, and Your Budget",

            features: [
                {
                    feature: 'Quote Turnaround',
                    others: '5–7 days',
                    homeyy: 'Same day'
                },
                {
                    feature: 'Material Recommendation',
                    others: 'Push highest-margin product ',
                    homeyy: 'Recommend based on your climate & budget'
                },
                {
                    feature: 'Storm Damage Assistance',
                    others: 'You contact insurance yourself',
                    homeyy: 'Free inspection + full claim assistance'
                },
                {
                    feature: 'HOA Compliance Help',
                    others: 'Not offered',
                    homeyy: 'Full documentation & approval support'
                },
                {
                    feature: 'Bundling',
                    others: 'Siding only',
                    homeyy: 'Siding + windows + gutters in one project'
                },
                {
                    feature: 'Daily Site Cleanup',
                    others: 'End of project only',
                    homeyy: 'Every evening — yard always tidy'
                },
                {
                    feature: 'Financing',
                    others: 'Not available',
                    homeyy: '0% financing on full exterior projects'
                },
            ]
        },


    };


    // *\----------------------------- testimonial Content  ------------------------------------\*

    testimonialContent: any = {

        roofing: {
            tag: 'TESTIMONIALS',
            titleLine1: 'What Our Clients',
            titleLine2: 'Are Saying?',
            description:
                'Hear from our satisfied clients who trust us for top-quality service,reliable results, and exceptional customer care on every project.',

            reviews: [
                {
                    name: 'Sarah M',
                    location: 'Madrid, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "They were on my roof in 3 hours after my call. The crew was professional, the cleanup was spotless, and the whole replacement was done before dinner. I've never had a contractor experience like this."
                },
                {
                    name: 'James T',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "After the hailstorm I was overwhelmed. [Company] handled everything — the inspection, photos, the insurance adjuster meeting. I didn't have to do anything except approve the work. Roof looks incredible"
                },
                {
                    name: 'Sarah M',
                    location: 'Madrid, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "They were on my roof in 3 hours after my call. The crew was professional, the cleanup was spotless, and the whole replacement was done before dinner. I've never had a contractor experience like this."
                },
                {
                    name: 'James T',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "After the hailstorm I was overwhelmed. [Company] handled everything — the inspection, photos, the insurance adjuster meeting. I didn't have to do anything except approve the work. Roof looks incredible"
                },
            ]
        },

        bathroom: {
            tag: 'TESTIMONIALS',
            titleLine1: 'What Our Clients',
            titleLine2: 'Are Saying?',
            description:
                'Hear from our satisfied clients who trust us for top-quality service, reliable results, and exceptional customer care on every project.',

            reviews: [
                {
                    name: 'SaraRachel & Tom H',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "We were nervous after a bad experience with another contractor. [Company] walked us through every step, showed us samples, and finished 2 days ahead of schedule. The tile work is absolutely stunning."
                },
                {
                    name: 'David M',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "I expected bathroom remodels to be stressful and over-budget. [Company] gave me a fixed price, stuck to it, and transformed our outdated bathroom into something we're genuinely proud to show guests."
                },
                {
                    name: 'SaraRachel & Tom H',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "We were nervous after a bad experience with another contractor. [Company] walked us through every step, showed us samples, and finished 2 days ahead of schedule. The tile work is absolutely stunning."
                },
                {
                    name: 'David M',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "I expected bathroom remodels to be stressful and over-budget. [Company] gave me a fixed price, stuck to it, and transformed our outdated bathroom into something we're genuinely proud to show guests."
                }
            ]
        },

        window: {
            tag: 'TESTIMONIALS',
            titleLine1: 'What Our Clients',
            titleLine2: 'Are Saying?',
            description:
                'Hear from our satisfied clients who trust us for top-quality service,reliable results, and exceptional customer care on every project.',

            reviews: [
                {
                    name: 'Karen S',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "We replaced 14 windows and our first heating bill dropped $112. The installers were meticulous — they even patched the trim perfectly. I wished I'd done this 5 years ago."
                },
                {
                    name: 'Phil T',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "[Company] was the only company that explained the warranty in plain English before I signed. Two years later I had a seal failure and they replaced the pane within a week — no charge, no argument."
                },
                {
                    name: 'Karen S',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "We replaced 14 windows and our first heating bill dropped $112. The installers were meticulous — they even patched the trim perfectly. I wished I'd done this 5 years ago."
                },
                {
                    name: 'Phil T',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "[Company] was the only company that explained the warranty in plain English before I signed. Two years later I had a seal failure and they replaced the pane within a week — no charge, no argument."
                },
            ]
        },

        hvac: {
            tag: 'TESTIMONIALS',
            titleLine1: 'What Our Clients',
            titleLine2: 'Are Saying?',
            description:
                'Hear from our satisfied clients who trust us for top-quality service,reliable results, and exceptional customer care on every project.',

            reviews: [
                {
                    name: 'Sarah M',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "Our AC died at 9pm on a Friday during a heat wave. I called [Company] and a tech was at our door by 10:30. Fixed it in 45 minutes — cost exactly what they quoted. Unbelievable service."
                },
                {
                    name: 'Linda K',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "I got 3 quotes for a new HVAC system. [Company] was the only one who showed me a repair-vs-replace breakdown and didn't pressure me. Went with them. Install was clean, fast, and the energy bill dropped $80/month."
                },
                {
                    name: 'Sarah M',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "Our AC died at 9pm on a Friday during a heat wave. I called [Company] and a tech was at our door by 10:30. Fixed it in 45 minutes — cost exactly what they quoted. Unbelievable service."
                },
                {
                    name: 'Linda K',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "I got 3 quotes for a new HVAC system. [Company] was the only one who showed me a repair-vs-replace breakdown and didn't pressure me. Went with them. Install was clean, fast, and the energy bill dropped $80/month."
                },
            ]
        },

        siding: {
            tag: 'TESTIMONIALS',
            titleLine1: 'What Our Clients',
            titleLine2: 'Are Saying?',
            description:
                'Hear from our satisfied clients who trust us for top-quality service,reliable results, and exceptional customer care on every project.',

            reviews: [
                {
                    name: 'Jim & Carol B',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "After the hailstorm, [Company] came out within 48 hours, documented all the damage with photos, and handled everything with my insurance company. New fiber cement siding installed 3 weeks later — looks like a completely different house."
                },
                {
                    name: 'Amanda P',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "We'd been putting off residing for 3 years because we were overwhelmed by the options. [Company]'s consultant spent an hour with us, brought samples, and helped us pick something that looks amazing. Neighbors keep stopping to ask who we used."
                },
                {
                    name: 'Jim & Carol B',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "After the hailstorm, [Company] came out within 48 hours, documented all the damage with photos, and handled everything with my insurance company. New fiber cement siding installed 3 weeks later — looks like a completely different house."
                },
                {
                    name: 'Amanda P',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "We'd been putting off residing for 3 years because we were overwhelmed by the options. [Company]'s consultant spent an hour with us, brought samples, and helped us pick something that looks amazing. Neighbors keep stopping to ask who we used."
                }
            ]
        },

         kitchen: {
            tag: 'TESTIMONIALS',
            titleLine1: 'What Our Clients',
            titleLine2: 'Are Saying?',
            description:
                'Hear from our satisfied clients who trust us for top-quality service,reliable results, and exceptional customer care on every project.',

            reviews: [
                {
                    name: 'Jim & Carol B',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "After the hailstorm, [Company] came out within 48 hours, documented all the damage with photos, and handled everything with my insurance company. New fiber cement siding installed 3 weeks later — looks like a completely different house."
                },
                {
                    name: 'Amanda P',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "We'd been putting off residing for 3 years because we were overwhelmed by the options. [Company]'s consultant spent an hour with us, brought samples, and helped us pick something that looks amazing. Neighbors keep stopping to ask who we used."
                },
                {
                    name: 'Jim & Carol B',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "After the hailstorm, [Company] came out within 48 hours, documented all the damage with photos, and handled everything with my insurance company. New fiber cement siding installed 3 weeks later — looks like a completely different house."
                },
                {
                    name: 'Amanda P',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "We'd been putting off residing for 3 years because we were overwhelmed by the options. [Company]'s consultant spent an hour with us, brought samples, and helped us pick something that looks amazing. Neighbors keep stopping to ask who we used."
                }
            ]
        },

         plumbing: {
            tag: 'TESTIMONIALS',
            titleLine1: 'What Our Clients',
            titleLine2: 'Are Saying?',
            description:
                'Hear from our satisfied clients who trust us for top-quality service,reliable results, and exceptional customer care on every project.',

            reviews: [
                {
                    name: 'Jim & Carol B',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "After the hailstorm, [Company] came out within 48 hours, documented all the damage with photos, and handled everything with my insurance company. New fiber cement siding installed 3 weeks later — looks like a completely different house."
                },
                {
                    name: 'Amanda P',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "We'd been putting off residing for 3 years because we were overwhelmed by the options. [Company]'s consultant spent an hour with us, brought samples, and helped us pick something that looks amazing. Neighbors keep stopping to ask who we used."
                },
                {
                    name: 'Jim & Carol B',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "After the hailstorm, [Company] came out within 48 hours, documented all the damage with photos, and handled everything with my insurance company. New fiber cement siding installed 3 weeks later — looks like a completely different house."
                },
                {
                    name: 'Amanda P',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "We'd been putting off residing for 3 years because we were overwhelmed by the options. [Company]'s consultant spent an hour with us, brought samples, and helped us pick something that looks amazing. Neighbors keep stopping to ask who we used."
                }
            ]
        },

         door: {
            tag: 'TESTIMONIALS',
            titleLine1: 'What Our Clients',
            titleLine2: 'Are Saying?',
            description:
                'Hear from our satisfied clients who trust us for top-quality service,reliable results, and exceptional customer care on every project.',

            reviews: [
                {
                    name: 'Jim & Carol B',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "After the hailstorm, [Company] came out within 48 hours, documented all the damage with photos, and handled everything with my insurance company. New fiber cement siding installed 3 weeks later — looks like a completely different house."
                },
                {
                    name: 'Amanda P',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "We'd been putting off residing for 3 years because we were overwhelmed by the options. [Company]'s consultant spent an hour with us, brought samples, and helped us pick something that looks amazing. Neighbors keep stopping to ask who we used."
                },
                {
                    name: 'Jim & Carol B',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "After the hailstorm, [Company] came out within 48 hours, documented all the damage with photos, and handled everything with my insurance company. New fiber cement siding installed 3 weeks later — looks like a completely different house."
                },
                {
                    name: 'Amanda P',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "We'd been putting off residing for 3 years because we were overwhelmed by the options. [Company]'s consultant spent an hour with us, brought samples, and helped us pick something that looks amazing. Neighbors keep stopping to ask who we used."
                }
            ]
        },

         flooring: {
            tag: 'TESTIMONIALS',
            titleLine1: 'What Our Clients',
            titleLine2: 'Are Saying?',
            description:
                'Hear from our satisfied clients who trust us for top-quality service,reliable results, and exceptional customer care on every project.',

            reviews: [
                {
                    name: 'Jim & Carol B',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "After the hailstorm, [Company] came out within 48 hours, documented all the damage with photos, and handled everything with my insurance company. New fiber cement siding installed 3 weeks later — looks like a completely different house."
                },
                {
                    name: 'Amanda P',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "We'd been putting off residing for 3 years because we were overwhelmed by the options. [Company]'s consultant spent an hour with us, brought samples, and helped us pick something that looks amazing. Neighbors keep stopping to ask who we used."
                },
                {
                    name: 'Jim & Carol B',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "After the hailstorm, [Company] came out within 48 hours, documented all the damage with photos, and handled everything with my insurance company. New fiber cement siding installed 3 weeks later — looks like a completely different house."
                },
                {
                    name: 'Amanda P',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "We'd been putting off residing for 3 years because we were overwhelmed by the options. [Company]'s consultant spent an hour with us, brought samples, and helped us pick something that looks amazing. Neighbors keep stopping to ask who we used."
                }
            ]
        },

         gutter: {
            tag: 'TESTIMONIALS',
            titleLine1: 'What Our Clients',
            titleLine2: 'Are Saying?',
            description:
                'Hear from our satisfied clients who trust us for top-quality service,reliable results, and exceptional customer care on every project.',

            reviews: [
                {
                    name: 'Jim & Carol B',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "After the hailstorm, [Company] came out within 48 hours, documented all the damage with photos, and handled everything with my insurance company. New fiber cement siding installed 3 weeks later — looks like a completely different house."
                },
                {
                    name: 'Amanda P',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "We'd been putting off residing for 3 years because we were overwhelmed by the options. [Company]'s consultant spent an hour with us, brought samples, and helped us pick something that looks amazing. Neighbors keep stopping to ask who we used."
                },
                {
                    name: 'Jim & Carol B',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "After the hailstorm, [Company] came out within 48 hours, documented all the damage with photos, and handled everything with my insurance company. New fiber cement siding installed 3 weeks later — looks like a completely different house."
                },
                {
                    name: 'Amanda P',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "We'd been putting off residing for 3 years because we were overwhelmed by the options. [Company]'s consultant spent an hour with us, brought samples, and helped us pick something that looks amazing. Neighbors keep stopping to ask who we used."
                }
            ]
        },

         fencing: {
            tag: 'TESTIMONIALS',
            titleLine1: 'What Our Clients',
            titleLine2: 'Are Saying?',
            description:
                'Hear from our satisfied clients who trust us for top-quality service,reliable results, and exceptional customer care on every project.',

            reviews: [
                {
                    name: 'Jim & Carol B',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "After the hailstorm, [Company] came out within 48 hours, documented all the damage with photos, and handled everything with my insurance company. New fiber cement siding installed 3 weeks later — looks like a completely different house."
                },
                {
                    name: 'Amanda P',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "We'd been putting off residing for 3 years because we were overwhelmed by the options. [Company]'s consultant spent an hour with us, brought samples, and helped us pick something that looks amazing. Neighbors keep stopping to ask who we used."
                },
                {
                    name: 'Jim & Carol B',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "After the hailstorm, [Company] came out within 48 hours, documented all the damage with photos, and handled everything with my insurance company. New fiber cement siding installed 3 weeks later — looks like a completely different house."
                },
                {
                    name: 'Amanda P',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "We'd been putting off residing for 3 years because we were overwhelmed by the options. [Company]'s consultant spent an hour with us, brought samples, and helped us pick something that looks amazing. Neighbors keep stopping to ask who we used."
                }
            ]
        },

         solar: {
            tag: 'TESTIMONIALS',
            titleLine1: 'What Our Clients',
            titleLine2: 'Are Saying?',
            description:
                'Hear from our satisfied clients who trust us for top-quality service,reliable results, and exceptional customer care on every project.',

            reviews: [
                {
                    name: 'Jim & Carol B',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "After the hailstorm, [Company] came out within 48 hours, documented all the damage with photos, and handled everything with my insurance company. New fiber cement siding installed 3 weeks later — looks like a completely different house."
                },
                {
                    name: 'Amanda P',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "We'd been putting off residing for 3 years because we were overwhelmed by the options. [Company]'s consultant spent an hour with us, brought samples, and helped us pick something that looks amazing. Neighbors keep stopping to ask who we used."
                },
                {
                    name: 'Jim & Carol B',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "After the hailstorm, [Company] came out within 48 hours, documented all the damage with photos, and handled everything with my insurance company. New fiber cement siding installed 3 weeks later — looks like a completely different house."
                },
                {
                    name: 'Amanda P',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "We'd been putting off residing for 3 years because we were overwhelmed by the options. [Company]'s consultant spent an hour with us, brought samples, and helped us pick something that looks amazing. Neighbors keep stopping to ask who we used."
                }
            ]
        },

         homesecurity: {
            tag: 'TESTIMONIALS',
            titleLine1: 'What Our Clients',
            titleLine2: 'Are Saying?',
            description:
                'Hear from our satisfied clients who trust us for top-quality service,reliable results, and exceptional customer care on every project.',

            reviews: [
                {
                    name: 'Jim & Carol B',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "After the hailstorm, [Company] came out within 48 hours, documented all the damage with photos, and handled everything with my insurance company. New fiber cement siding installed 3 weeks later — looks like a completely different house."
                },
                {
                    name: 'Amanda P',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "We'd been putting off residing for 3 years because we were overwhelmed by the options. [Company]'s consultant spent an hour with us, brought samples, and helped us pick something that looks amazing. Neighbors keep stopping to ask who we used."
                },
                {
                    name: 'Jim & Carol B',
                    location: 'Mike D, Spain',
                    image: '../../../../assets/images/home/client_1.png',
                    review:
                        "After the hailstorm, [Company] came out within 48 hours, documented all the damage with photos, and handled everything with my insurance company. New fiber cement siding installed 3 weeks later — looks like a completely different house."
                },
                {
                    name: 'Amanda P',
                    location: 'New York, USA',
                    image: '../../../../assets/images/home/client_2.png',
                    review:
                        "We'd been putting off residing for 3 years because we were overwhelmed by the options. [Company]'s consultant spent an hour with us, brought samples, and helped us pick something that looks amazing. Neighbors keep stopping to ask who we used."
                }
            ]
        },

    };

}

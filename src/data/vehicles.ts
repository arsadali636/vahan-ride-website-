import type {
  VehicleCatalogueItem,
  VehicleCategoryMeta,
  VehicleCategorySlug,
} from "@/types/vahanride";

/**
 * Top-level confirmed vehicle categories.
 */
export const VEHICLE_CATEGORIES: VehicleCategoryMeta[] = [
  {
    slug: "car",
    name: "Cars",
    singularName: "Car",
    shortDescription: "Comfortable transportation for city journeys.",
    useCase: "Family outings, office commutes, and longer intra-city trips.",
    heroImageUrl: "/images/vehicles/car.jpg",
  },
  {
    slug: "auto",
    name: "Auto Rickshaw",
    singularName: "Auto Rickshaw",
    shortDescription: "A convenient option for everyday local city travel.",
    useCase: "Market visits, daily commutes, and point-to-point urban travel.",
    heroImageUrl: "/images/vehicles/auto.jpg",
  },
  {
    slug: "erickshaw",
    name: "E-Rickshaw",
    singularName: "E-Rickshaw",
    shortDescription:
      "Affordable local transportation for everyday short-distance journeys.",
    useCase: "Neighbourhood commutes, campus travel, and last-mile trips.",
    heroImageUrl: "/images/vehicles/e-rickshaw.jpg",
  },
  {
    slug: "load",
    name: "Load Vehicles",
    singularName: "Load Vehicle",
    shortDescription: "Practical transportation for goods and cargo.",
    useCase: "Local goods movement, shop supplies, and cargo transportation.",
    heroImageUrl: "/images/vehicles/load-vehicle.jpg",
  },
];

/**
 * Centralized Vehicle Catalogue Dataset (25 representative Indian mobility models).
 * Clearly marked as catalogue examples (`isCatalogueExample: true`) until live fleet
 * availability is connected via an authorized backend API.
 */
export const VEHICLE_CATALOGUE: VehicleCatalogueItem[] = [
  /* ==========================================================================
   * A. CARS (14 Representative Indian Passenger Models)
   * ========================================================================== */
  {
    id: "maruti-suzuki-dzire",
    brand: "Maruti Suzuki",
    model: "Dzire",
    displayName: "Maruti Suzuki Dzire",
    category: "car",
    bodyStyle: "sedan",
    image: "/images/vehicles/car.jpg",
    galleryImages: ["/images/vehicles/car.jpg"],
    passengerCapacity: "4 Passengers + Driver",
    luggageCapacity: "Boot space for 2–3 medium bags",
    fuelType: "Petrol / CNG",
    transmission: "Manual / AMT",
    description:
      "Popular Indian compact sedan suited for comfortable daily city commutes and airport or station transfers.",
    useCase: "Everyday city rides, work commutes, and family travel.",
    specifications: [
      { label: "Body Type", value: "Compact Sedan" },
      { label: "Seating", value: "5 Seater (4 Passengers)" },
      { label: "Fuel Options", value: "Petrol / Factory CNG" },
      { label: "Transmission", value: "5-Speed Manual / AMT" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },
  {
    id: "maruti-suzuki-swift",
    brand: "Maruti Suzuki",
    model: "Swift",
    displayName: "Maruti Suzuki Swift",
    category: "car",
    bodyStyle: "hatchback",
    image: null,
    galleryImages: [],
    passengerCapacity: "4 Passengers + Driver",
    luggageCapacity: "Compact hatchback boot (1–2 bags)",
    fuelType: "Petrol / CNG",
    transmission: "Manual / AMT",
    description:
      "Agile Indian city hatchback designed for quick urban manoeuvrability and everyday passenger rides.",
    useCase: "Solo commutes, office rides, and short city trips.",
    specifications: [
      { label: "Body Type", value: "Hatchback" },
      { label: "Seating", value: "5 Seater (4 Passengers)" },
      { label: "Fuel Options", value: "Petrol / CNG" },
      { label: "Transmission", value: "Manual / AMT" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },
  {
    id: "maruti-suzuki-wagonr",
    brand: "Maruti Suzuki",
    model: "WagonR",
    displayName: "Maruti Suzuki WagonR",
    category: "car",
    bodyStyle: "hatchback",
    image: null,
    galleryImages: [],
    passengerCapacity: "4 Passengers + Driver",
    luggageCapacity: "Practical tall-hatch boot",
    fuelType: "Petrol / CNG",
    transmission: "Manual / AMT",
    description:
      "Spacious tall-boy Indian hatchback offering easy ingress/egress and practical headroom for daily city travel.",
    useCase: "Everyday urban rides, senior-friendly entry, and market trips.",
    specifications: [
      { label: "Body Type", value: "Tall-Boy Hatchback" },
      { label: "Seating", value: "5 Seater (4 Passengers)" },
      { label: "Fuel Options", value: "Petrol / CNG" },
      { label: "Transmission", value: "Manual / AMT" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },
  {
    id: "maruti-suzuki-ertiga",
    brand: "Maruti Suzuki",
    model: "Ertiga",
    displayName: "Maruti Suzuki Ertiga",
    category: "car",
    bodyStyle: "mpv",
    image: null,
    galleryImages: [],
    passengerCapacity: "6 Passengers + Driver",
    luggageCapacity: "Flexible 3-row folding cargo space",
    fuelType: "Petrol / CNG",
    transmission: "Manual / Automatic",
    description:
      "Three-row Indian MPV built for larger families, group travel, and shared outstation or city journeys.",
    useCase: "Group travel, family outings, and multi-passenger rides.",
    specifications: [
      { label: "Body Type", value: "MPV (7-Seater)" },
      { label: "Seating", value: "7 Seater (6 Passengers)" },
      { label: "Fuel Options", value: "Petrol / CNG" },
      { label: "Transmission", value: "Manual / Automatic" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },
  {
    id: "hyundai-grand-i10-nios",
    brand: "Hyundai",
    model: "Grand i10 NIOS",
    displayName: "Hyundai Grand i10 NIOS",
    category: "car",
    bodyStyle: "hatchback",
    image: null,
    galleryImages: [],
    passengerCapacity: "4 Passengers + Driver",
    luggageCapacity: "Compact city boot",
    fuelType: "Petrol / CNG",
    transmission: "Manual / AMT",
    description:
      "Refined urban hatchback with smooth city ride quality and practical rear-seat comfort.",
    useCase: "Daily office commutes and point-to-point city travel.",
    specifications: [
      { label: "Body Type", value: "Hatchback" },
      { label: "Seating", value: "5 Seater (4 Passengers)" },
      { label: "Fuel Options", value: "Petrol / CNG" },
      { label: "Transmission", value: "Manual / AMT" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },
  {
    id: "hyundai-aura",
    brand: "Hyundai",
    model: "Aura",
    displayName: "Hyundai Aura",
    category: "car",
    bodyStyle: "sedan",
    image: null,
    galleryImages: [],
    passengerCapacity: "4 Passengers + Driver",
    luggageCapacity: "Sedan boot for 2–3 bags",
    fuelType: "Petrol / CNG",
    transmission: "Manual / AMT",
    description:
      "Practical compact sedan tailored for comfortable urban passenger commutes and luggage-friendly trips.",
    useCase: "Business commutes, station transfers, and family rides.",
    specifications: [
      { label: "Body Type", value: "Compact Sedan" },
      { label: "Seating", value: "5 Seater (4 Passengers)" },
      { label: "Fuel Options", value: "Petrol / CNG" },
      { label: "Transmission", value: "Manual / AMT" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },
  {
    id: "hyundai-i20",
    brand: "Hyundai",
    model: "i20",
    displayName: "Hyundai i20",
    category: "car",
    bodyStyle: "hatchback",
    image: null,
    galleryImages: [],
    passengerCapacity: "4 Passengers + Driver",
    luggageCapacity: "Spacious hatchback boot",
    fuelType: "Petrol",
    transmission: "Manual / IVT",
    description:
      "Wide-cabin premium hatchback offering extra rear legroom for longer intra-city journeys.",
    useCase: "Comfortable urban rides and longer city commutes.",
    specifications: [
      { label: "Body Type", value: "Premium Hatchback" },
      { label: "Seating", value: "5 Seater (4 Passengers)" },
      { label: "Fuel Options", value: "Petrol" },
      { label: "Transmission", value: "Manual / IVT" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },
  {
    id: "tata-tiago",
    brand: "Tata",
    model: "Tiago",
    displayName: "Tata Tiago",
    category: "car",
    bodyStyle: "hatchback",
    image: null,
    galleryImages: [],
    passengerCapacity: "4 Passengers + Driver",
    luggageCapacity: "Compact hatchback boot",
    fuelType: "Petrol / CNG / Electric",
    transmission: "Manual / AMT",
    description:
      "Sturdy Indian hatchback available across petrol, CNG, and electric powertrains for daily city rides.",
    useCase: "Everyday city commutes and short-to-medium urban trips.",
    specifications: [
      { label: "Body Type", value: "Hatchback" },
      { label: "Seating", value: "5 Seater (4 Passengers)" },
      { label: "Fuel Options", value: "Petrol / CNG / EV" },
      { label: "Transmission", value: "Manual / AMT" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },
  {
    id: "tata-tigor",
    brand: "Tata",
    model: "Tigor",
    displayName: "Tata Tigor",
    category: "car",
    bodyStyle: "sedan",
    image: null,
    galleryImages: [],
    passengerCapacity: "4 Passengers + Driver",
    luggageCapacity: "Deep sedan boot",
    fuelType: "Petrol / CNG / Electric",
    transmission: "Manual / AMT",
    description:
      "Compact notchback sedan widely used for city passenger travel, including electric fleet variants.",
    useCase: "City travel, office commutes, and luggage-carrying rides.",
    specifications: [
      { label: "Body Type", value: "Compact Sedan" },
      { label: "Seating", value: "5 Seater (4 Passengers)" },
      { label: "Fuel Options", value: "Petrol / CNG / EV" },
      { label: "Transmission", value: "Manual / AMT" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },
  {
    id: "tata-altroz",
    brand: "Tata",
    model: "Altroz",
    displayName: "Tata Altroz",
    category: "car",
    bodyStyle: "hatchback",
    image: null,
    galleryImages: [],
    passengerCapacity: "4 Passengers + Driver",
    luggageCapacity: "Generous hatchback boot",
    fuelType: "Petrol / Diesel / CNG",
    transmission: "Manual / DCA",
    description:
      "Spacious premium hatchback with flat rear floor and stable highway-and-city ride manners.",
    useCase: "Comfortable city rides and longer inter-area commutes.",
    specifications: [
      { label: "Body Type", value: "Premium Hatchback" },
      { label: "Seating", value: "5 Seater (4 Passengers)" },
      { label: "Fuel Options", value: "Petrol / Diesel / CNG" },
      { label: "Transmission", value: "Manual / DCA" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },
  {
    id: "tata-nexon",
    brand: "Tata",
    model: "Nexon",
    displayName: "Tata Nexon",
    category: "car",
    bodyStyle: "compact-suv",
    image: null,
    galleryImages: [],
    passengerCapacity: "4 Passengers + Driver",
    luggageCapacity: "SUV boot for 3 bags",
    fuelType: "Petrol / Diesel / Electric",
    transmission: "Manual / AMT / DCA",
    description:
      "High-ground-clearance Indian compact SUV suited for varied city road conditions and comfortable travel.",
    useCase: "Family journeys, rough urban roads, and longer rides.",
    specifications: [
      { label: "Body Type", value: "Compact SUV" },
      { label: "Seating", value: "5 Seater (4 Passengers)" },
      { label: "Fuel Options", value: "Petrol / Diesel / EV" },
      { label: "Transmission", value: "Manual / AMT / DCA" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },
  {
    id: "honda-amaze",
    brand: "Honda",
    model: "Amaze",
    displayName: "Honda Amaze",
    category: "car",
    bodyStyle: "sedan",
    image: null,
    galleryImages: [],
    passengerCapacity: "4 Passengers + Driver",
    luggageCapacity: "Large 420L-class sedan boot",
    fuelType: "Petrol",
    transmission: "Manual / CVT",
    description:
      "Smooth-riding Indian family sedan known for generous rear legroom and quiet cabin comfort.",
    useCase: "Work travel, family outings, and airport transfers.",
    specifications: [
      { label: "Body Type", value: "Compact Sedan" },
      { label: "Seating", value: "5 Seater (4 Passengers)" },
      { label: "Fuel Options", value: "Petrol" },
      { label: "Transmission", value: "Manual / CVT" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },
  {
    id: "toyota-glanza",
    brand: "Toyota",
    model: "Glanza",
    displayName: "Toyota Glanza",
    category: "car",
    bodyStyle: "hatchback",
    image: null,
    galleryImages: [],
    passengerCapacity: "4 Passengers + Driver",
    luggageCapacity: "Practical hatchback boot",
    fuelType: "Petrol / CNG",
    transmission: "Manual / AMT",
    description:
      "Efficient urban hatchback offering comfortable rear seating and smooth city drivability.",
    useCase: "Everyday city commutes and weekend travel.",
    specifications: [
      { label: "Body Type", value: "Premium Hatchback" },
      { label: "Seating", value: "5 Seater (4 Passengers)" },
      { label: "Fuel Options", value: "Petrol / CNG" },
      { label: "Transmission", value: "Manual / AMT" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },
  {
    id: "toyota-rumion",
    brand: "Toyota",
    model: "Rumion",
    displayName: "Toyota Rumion",
    category: "car",
    bodyStyle: "mpv",
    image: null,
    galleryImages: [],
    passengerCapacity: "6 Passengers + Driver",
    luggageCapacity: "Flexible 3-row luggage area",
    fuelType: "Petrol / CNG",
    transmission: "Manual / Automatic",
    description:
      "Practical 7-seater family MPV suited for group commutes, family trips, and shared rides.",
    useCase: "Group travel and multi-passenger city journeys.",
    specifications: [
      { label: "Body Type", value: "MPV (7-Seater)" },
      { label: "Seating", value: "7 Seater (6 Passengers)" },
      { label: "Fuel Options", value: "Petrol / CNG" },
      { label: "Transmission", value: "Manual / Automatic" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },

  /* ==========================================================================
   * B. AUTO RICKSHAW (3 Indian Three-Wheeler Variants)
   * ========================================================================== */
  {
    id: "standard-auto-rickshaw",
    brand: "Indian Three-Wheeler",
    model: "Standard Auto Rickshaw",
    displayName: "Standard Auto Rickshaw",
    category: "auto",
    bodyStyle: "auto-standard",
    image: "/images/vehicles/auto.jpg",
    galleryImages: ["/images/vehicles/auto.jpg"],
    passengerCapacity: "Up to 3 Passengers",
    luggageCapacity: "Small hand baggage",
    fuelType: "Petrol / LPG",
    transmission: "Manual",
    description:
      "Classic Indian three-wheel passenger auto-rickshaw built for agile point-to-point movement through busy city streets.",
    useCase: "Market visits, daily commutes, and short-to-medium city rides.",
    specifications: [
      { label: "Configuration", value: "3-Wheel Passenger Auto" },
      { label: "Seating", value: "Driver + 3 Passengers" },
      { label: "Fuel Options", value: "Petrol / LPG" },
      { label: "Enclosure", value: "Traditional Canopy Hood" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },
  {
    id: "cng-auto-rickshaw",
    brand: "Indian Three-Wheeler",
    model: "CNG Auto Rickshaw",
    displayName: "CNG Auto Rickshaw",
    category: "auto",
    bodyStyle: "auto-cng",
    image: null,
    galleryImages: [],
    passengerCapacity: "Up to 3 Passengers",
    luggageCapacity: "Small hand baggage",
    fuelType: "CNG",
    transmission: "Manual",
    description:
      "Compressed Natural Gas Indian auto-rickshaw commonly used for clean, economical everyday urban commutes.",
    useCase: "Daily office commutes, station drops, and city errands.",
    specifications: [
      { label: "Configuration", value: "3-Wheel Passenger Auto" },
      { label: "Seating", value: "Driver + 3 Passengers" },
      { label: "Fuel Type", value: "CNG" },
      { label: "Transmission", value: "Manual" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },
  {
    id: "electric-auto-rickshaw",
    brand: "Indian Three-Wheeler EV",
    model: "Electric Auto Rickshaw",
    displayName: "Electric Auto Rickshaw",
    category: "auto",
    bodyStyle: "auto-ev",
    image: null,
    galleryImages: [],
    passengerCapacity: "Up to 3 Passengers",
    luggageCapacity: "Small hand baggage",
    fuelType: "Electric (Battery)",
    transmission: "Automatic / Direct Drive",
    description:
      "Zero-tailpipe-emission electric passenger auto-rickshaw offering quiet, smooth local city rides.",
    useCase: "Eco-friendly city commutes and neighbourhood travel.",
    specifications: [
      { label: "Configuration", value: "3-Wheel Electric Auto" },
      { label: "Seating", value: "Driver + 3 Passengers" },
      { label: "Powertrain", value: "Battery Electric" },
      { label: "Drive", value: "Automatic / Direct Drive" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },

  /* ==========================================================================
   * C. E-RICKSHAW (3 Indian Electric Passenger Rickshaw Variants)
   * ========================================================================== */
  {
    id: "passenger-e-rickshaw",
    brand: "Indian E-Rickshaw",
    model: "Standard Passenger E-Rickshaw",
    displayName: "Standard Passenger E-Rickshaw",
    category: "erickshaw",
    bodyStyle: "erickshaw-open",
    image: "/images/vehicles/e-rickshaw.jpg",
    galleryImages: ["/images/vehicles/e-rickshaw.jpg"],
    passengerCapacity: "Up to 4 Passengers",
    luggageCapacity: "Compact personal bags",
    fuelType: "Electric",
    transmission: "Direct Drive",
    description:
      "Open-sided Indian electric three-wheeler designed for affordable short-distance and last-mile neighbourhood travel.",
    useCase: "Metro/bus feeder routes, campus commutes, and local markets.",
    specifications: [
      { label: "Configuration", value: "3-Wheel Electric Rickshaw" },
      { label: "Seating", value: "Driver + 4 Passengers" },
      { label: "Powertrain", value: "Electric" },
      { label: "Usage", value: "Short-Distance Local Trips" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },
  {
    id: "canopy-e-rickshaw",
    brand: "Indian E-Rickshaw",
    model: "Weather-Shield Passenger E-Rickshaw",
    displayName: "Weather-Shield Passenger E-Rickshaw",
    category: "erickshaw",
    bodyStyle: "erickshaw-canopy",
    image: null,
    galleryImages: [],
    passengerCapacity: "Up to 4 Passengers",
    luggageCapacity: "Compact personal bags",
    fuelType: "Electric",
    transmission: "Direct Drive",
    description:
      "Passenger electric rickshaw equipped with full roof canopy and side curtains for sun and rain protection.",
    useCase: "All-weather neighbourhood commutes and short local rides.",
    specifications: [
      { label: "Configuration", value: "Canopy E-Rickshaw" },
      { label: "Seating", value: "Driver + 4 Passengers" },
      { label: "Powertrain", value: "Electric" },
      { label: "Protection", value: "Full Roof & Side Curtains" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },
  {
    id: "extended-e-rickshaw",
    brand: "Indian E-Rickshaw",
    model: "Lithium-Ion Passenger E-Rickshaw",
    displayName: "Lithium-Ion Passenger E-Rickshaw",
    category: "erickshaw",
    bodyStyle: "erickshaw-extended",
    image: null,
    galleryImages: [],
    passengerCapacity: "Up to 4 Passengers",
    luggageCapacity: "Under-seat storage space",
    fuelType: "Electric (Lithium-Ion)",
    transmission: "Direct Drive",
    description:
      "Modern lithium-ion battery e-rickshaw variant designed for consistent short-distance local passenger service.",
    useCase: "Daily neighbourhood shuttles and local point-to-point travel.",
    specifications: [
      { label: "Configuration", value: "3-Wheel Lithium E-Rickshaw" },
      { label: "Seating", value: "Driver + 4 Passengers" },
      { label: "Battery", value: "Lithium-Ion" },
      { label: "Drive", value: "Direct Drive" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },

  /* ==========================================================================
   * D. LOAD VEHICLES (5 Indian Commercial Goods Carrier Variants)
   * ========================================================================== */
  {
    id: "tata-ace-chhota-hathi",
    brand: "Tata",
    model: "Ace (Chhota Hathi)",
    displayName: "Tata Ace / Chhota Hathi",
    category: "load",
    bodyStyle: "mini-truck",
    image: "/images/vehicles/load-vehicle.jpg",
    galleryImages: ["/images/vehicles/load-vehicle.jpg"],
    passengerCapacity: "Driver + 1 Helper",
    luggageCapacity: "Open/covered flatbed cargo bay",
    fuelType: "Diesel / Petrol / CNG / EV",
    transmission: "Manual",
    description:
      "India's iconic compact commercial mini-truck suited for local shop deliveries, appliances, and urban cargo movement.",
    useCase: "Retail restocking, household shifting, and local goods transport.",
    specifications: [
      { label: "Vehicle Type", value: "4-Wheel Mini Truck" },
      { label: "Cabin", value: "Cab-Over-Engine (2 Seats)" },
      { label: "Fuel Options", value: "Diesel / Petrol / CNG / EV" },
      { label: "Cargo Bed", value: "Compact Commercial Deck" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },
  {
    id: "mahindra-jeeto",
    brand: "Mahindra",
    model: "Jeeto",
    displayName: "Mahindra Jeeto",
    category: "load",
    bodyStyle: "mini-truck",
    image: null,
    galleryImages: [],
    passengerCapacity: "Driver + 1 Helper",
    luggageCapacity: "Compact commercial cargo deck",
    fuelType: "Diesel / CNG",
    transmission: "Manual",
    description:
      "Compact Indian commercial mini-truck built for nimble intra-city cargo deliveries through narrow market lanes.",
    useCase: "Market supplies, wholesale distribution, and local cargo.",
    specifications: [
      { label: "Vehicle Type", value: "Compact Mini Truck" },
      { label: "Cabin", value: "2-Seater Commercial Cab" },
      { label: "Fuel Options", value: "Diesel / CNG" },
      { label: "Transmission", value: "Manual" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },
  {
    id: "small-goods-carrier",
    brand: "Indian Commercial",
    model: "Small Goods Carrier",
    displayName: "Small Goods Carrier",
    category: "load",
    bodyStyle: "pickup-cargo",
    image: null,
    galleryImages: [],
    passengerCapacity: "Driver + 1 Helper",
    luggageCapacity: "Medium flatbed cargo bay",
    fuelType: "Diesel / CNG",
    transmission: "Manual",
    description:
      "Practical four-wheel small goods carrier for transporting boxed inventory, hardware, and commercial parcels.",
    useCase: "B2B local deliveries and mid-size cargo transportation.",
    specifications: [
      { label: "Vehicle Type", value: "4-Wheel Goods Carrier" },
      { label: "Cabin", value: "2-Seater Cab" },
      { label: "Fuel Options", value: "Diesel / CNG" },
      { label: "Transmission", value: "Manual" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },
  {
    id: "three-wheeler-cargo",
    brand: "Indian Three-Wheeler",
    model: "Three-Wheeler Cargo Vehicle",
    displayName: "Three-Wheeler Cargo Vehicle",
    category: "load",
    bodyStyle: "cargo-3w",
    image: null,
    galleryImages: [],
    passengerCapacity: "Driver Only",
    luggageCapacity: "Rear open/closed cargo tray",
    fuelType: "CNG / Diesel",
    transmission: "Manual",
    description:
      "Agile three-wheeler cargo carrier ideal for tight urban streets, local kirana deliveries, and small loads.",
    useCase: "Last-mile goods delivery and narrow-lane cargo transport.",
    specifications: [
      { label: "Vehicle Type", value: "3-Wheel Cargo Loader" },
      { label: "Cabin", value: "Single Driver Cab" },
      { label: "Fuel Options", value: "CNG / Diesel" },
      { label: "Transmission", value: "Manual" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },
  {
    id: "electric-cargo-vehicle",
    brand: "Indian Commercial EV",
    model: "Electric Cargo Vehicle",
    displayName: "Electric Cargo Vehicle",
    category: "load",
    bodyStyle: "cargo-ev",
    image: null,
    galleryImages: [],
    passengerCapacity: "Driver Only",
    luggageCapacity: "Enclosed / open EV cargo box",
    fuelType: "Electric",
    transmission: "Automatic / Direct Drive",
    description:
      "Zero-emission electric cargo loader designed for quiet, clean intra-city parcel and commercial goods movement.",
    useCase: "Urban parcel runs, e-commerce drops, and local cargo.",
    specifications: [
      { label: "Vehicle Type", value: "Electric Cargo Carrier" },
      { label: "Powertrain", value: "Battery Electric" },
      { label: "Drive", value: "Automatic / Direct Drive" },
      { label: "Usage", value: "Zero-Emission City Cargo" },
    ],
    isCatalogueExample: true,
    availabilityStatus: "catalogue_example",
  },
];

/**
 * Resolve URL `?category=` parameter safely.
 * Returns `{ category, isInvalidParam }` so invalid categories show a clear fallback
 * rather than silently displaying the wrong category or a blank page.
 */
export function resolveCategoryParam(categoryParam?: string | null): {
  category: VehicleCategorySlug | "all";
  isInvalidParam: boolean;
} {
  if (!categoryParam || categoryParam.trim() === "") {
    return { category: "all", isInvalidParam: false };
  }
  const normalized = categoryParam.toLowerCase().trim();
  const aliasMap: Record<string, VehicleCategorySlug> = {
    car: "car",
    cars: "car",
    auto: "auto",
    "auto-rickshaw": "auto",
    erickshaw: "erickshaw",
    "e-rickshaw": "erickshaw",
    load: "load",
    "load-vehicle": "load",
    "load-vehicles": "load",
  };
  const resolved = aliasMap[normalized];
  if (!resolved) {
    return { category: "all", isInvalidParam: true };
  }
  return { category: resolved, isInvalidParam: false };
}

export function getCategoryMeta(slug: VehicleCategorySlug): VehicleCategoryMeta {
  return (
    VEHICLE_CATEGORIES.find((c) => c.slug === slug) ?? VEHICLE_CATEGORIES[0]
  );
}

export function getVehicleByIdFromCatalogue(
  id: string
): VehicleCatalogueItem | null {
  return VEHICLE_CATALOGUE.find((v) => v.id === id) ?? null;
}

export function getCategoryCounts(): Record<VehicleCategorySlug | "all", number> {
  return {
    all: VEHICLE_CATALOGUE.length,
    car: VEHICLE_CATALOGUE.filter((v) => v.category === "car").length,
    auto: VEHICLE_CATALOGUE.filter((v) => v.category === "auto").length,
    erickshaw: VEHICLE_CATALOGUE.filter((v) => v.category === "erickshaw").length,
    load: VEHICLE_CATALOGUE.filter((v) => v.category === "load").length,
  };
}

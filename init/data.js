const sampleListings = [
  {
    title: "rahul",
    description: "Sample listing 1",
    image: {
      url: "https://images.unsplash.com/photo-1505691723518-36a5ac3be353",
      filename: "sample1"
    },
    price: 120,
    location: "Mahendragarh, Haryana",
    country: "India",
    reviews: []
  },

  {
    title: "mountain resort",
    description: "Sample listing 2",
    image: {
      url: "https://images.unsplash.com/photo-1470246973918-29a93221c455",
      filename: "sample2"
    },
    price: 450,
    location: "Shimla, Himachal Pradesh",
    country: "India",
    reviews: []
  },

  {
    title: "beach villa",
    description: "Sample listing 3",
    image: {
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      filename: "sample3"
    },
    price: 900,
    location: "Goa",
    country: "India",
    reviews: []
  },

  {
    title: "city apartment",
    description: "Sample listing 4",
    image: {
      url: "https://images.unsplash.com/photo-1493809842364-78817add7ffb",
      filename: "sample4"
    },
    price: 300,
    location: "Delhi",
    country: "India",
    reviews: []
  },

  {
    title: "forest stay",
    description: "Sample listing 5",
    image: {
      url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
      filename: "sample5"
    },
    price: 550,
    location: "Jim Corbett, Uttarakhand",
    country: "India",
    reviews: []
  },

  {
    title: "heritage haveli",
    description: "Sample listing 6",
    image: {
      url: "https://images.unsplash.com/photo-1528909514045-2fa4ac7a08ba",
      filename: "sample6"
    },
    price: 800,
    location: "Jaipur, Rajasthan",
    country: "India",
    reviews: []
  },

  {
    title: "lake house",
    description: "Sample listing 7",
    image: {
      url: "https://images.unsplash.com/photo-1508672019048-805c876b67e2",
      filename: "sample7"
    },
    price: 700,
    location: "Udaipur, Rajasthan",
    country: "India",
    reviews: []
  },

  {
    title: "jungle hut",
    description: "Sample listing 8",
    image: {
      url: "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66",
      filename: "sample8"
    },
    price: 200,
    location: "Wayanad, Kerala",
    country: "India",
    reviews: []
  },

  {
    title: "luxury suite",
    description: "Sample listing 9",
    image: {
      url: "https://images.unsplash.com/photo-1551776235-dde6d4829808",
      filename: "sample9"
    },
    price: 1500,
    location: "Mumbai, Maharashtra",
    country: "India",
    reviews: []
  },

  {
    title: "small cottage",
    description: "Sample listing 10",
    image: {
      url: "https://images.unsplash.com/photo-1499696010181-4f35c5f6e0c1",
      filename: "sample10"
    },
    price: 250,
    location: "Ooty, Tamil Nadu",
    country: "India",
    reviews: []
  },

  {
    title: "studio room",
    description: "Sample listing 11",
    image: {
      url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
      filename: "sample11"
    },
    price: 180,
    location: "Pune, Maharashtra",
    country: "India",
    reviews: []
  },

  {
    title: "mountain camp",
    description: "Sample listing 12",
    image: {
      url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      filename: "sample12"
    },
    price: 120,
    location: "Manali, Himachal Pradesh",
    country: "India",
    reviews: []
  },

  {
    title: "desert camp",
    description: "Sample listing 13",
    image: {
      url: "https://images.unsplash.com/photo-1519681393784-d120267933ba",
      filename: "sample13"
    },
    price: 600,
    location: "Jaisalmer, Rajasthan",
    country: "India",
    reviews: []
  },

  {
    title: "eco stay",
    description: "Sample listing 14",
    image: {
      url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
      filename: "sample14"
    },
    price: 350,
    location: "Meghalaya",
    country: "India",
    reviews: []
  },

  {
    title: "tree house",
    description: "Sample listing 15",
    image: {
      url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
      filename: "sample15"
    },
    price: 500,
    location: "Munnar, Kerala",
    country: "India",
    reviews: []
  },

  {
    title: "cliff view room",
    description: "Sample listing 16",
    image: {
      url: "https://images.unsplash.com/photo-1505691938895-1758d7feb511",
      filename: "sample16"
    },
    price: 650,
    location: "Kodaikanal, Tamil Nadu",
    country: "India",
    reviews: []
  },

  {
    title: "river resort",
    description: "Sample listing 17",
    image: {
      url: "https://images.unsplash.com/photo-1455587734955-081b22074882",
      filename: "sample17"
    },
    price: 550,
    location: "Rishikesh, Uttarakhand",
    country: "India",
    reviews: []
  },

  {
    title: "village homestay",
    description: "Sample listing 18",
    image: {
      url: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe",
      filename: "sample18"
    },
    price: 150,
    location: "Haryana",
    country: "India",
    reviews: []
  },

  {
    title: "premium hotel",
    description: "Sample listing 19",
    image: {
      url: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267",
      filename: "sample19"
    },
    price: 2000,
    location: "Bangalore, Karnataka",
    country: "India",
    reviews: []
  },

  {
    title: "budget room",
    description: "Sample listing 20",
    image: {
      url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
      filename: "sample20"
    },
    price: 120,
    location: "Chennai, Tamil Nadu",
    country: "India",
    reviews: []
  },

  {
    title: "hilltop stay",
    description: "Sample listing 21",
    image: {
      url: "https://images.unsplash.com/photo-1508737804141-4c3b688e2546",
      filename: "sample21"
    },
    price: 900,
    location: "Darjeeling, West Bengal",
    country: "India",
    reviews: []
  },

  {
    title: "farmhouse",
    description: "Sample listing 22",
    image: {
      url: "https://images.unsplash.com/photo-1499696786230-29e1923079ea",
      filename: "sample22"
    },
    price: 350,
    location: "Punjab",
    country: "India",
    reviews: []
  },

  {
    title: "snow cabin",
    description: "Sample listing 23",
    image: {
      url: "https://images.unsplash.com/photo-1486915309851-b0cc1f8a0083",
      filename: "sample23"
    },
    price: 1100,
    location: "Gulmarg, Kashmir",
    country: "India",
    reviews: []
  },

  {
    title: "island hut",
    description: "Sample listing 24",
    image: {
      url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
      filename: "sample24"
    },
    price: 800,
    location: "Andaman & Nicobar",
    country: "India",
    reviews: []
  },

  {
    title: "modern condo",
    description: "Sample listing 25",
    image: {
      url: "https://images.unsplash.com/photo-1493809842364-78817add7ffb",
      filename: "sample25"
    },
    price: 600,
    location: "Hyderabad, Telangana",
    country: "India",
    reviews: []
  },

  {
    title: "desert villa",
    description: "Sample listing 26",
    image: {
      url: "https://images.unsplash.com/photo-1519817914152-22d216bb9170",
      filename: "sample26"
    },
    price: 1300,
    location: "Bikaner, Rajasthan",
    country: "India",
    reviews: []
  },

  {
    title: "lake view cabin",
    description: "Sample listing 27",
    image: {
      url: "https://images.unsplash.com/photo-1519821172141-b5d8d5c82f98",
      filename: "sample27"
    },
    price: 700,
    location: "Nainital, Uttarakhand",
    country: "India",
    reviews: []
  },

  {
    title: "glass house",
    description: "Sample listing 28",
    image: {
      url: "https://images.unsplash.com/photo-1504208434309-cb69f4fe52b0",
      filename: "sample28"
    },
    price: 1400,
    location: "Goa",
    country: "India",
    reviews: []
  },

  {
    title: "heritage cottage",
    description: "Sample listing 29",
    image: {
      url: "https://images.unsplash.com/photo-1479839672679-1f72408a6ae9",
      filename: "sample29"
    },
    price: 500,
    location: "Shimla, Himachal Pradesh",
    country: "India",
    reviews: []
  },

  {
    title: "eco village",
    description: "Sample listing 30",
    image: {
      url: "https://images.unsplash.com/photo-1455587734955-081b22074882",
      filename: "sample30"
    },
    price: 300,
    location: "Assam",
    country: "India",
    reviews: []
  }
];




module.exports = { data: sampleListings };

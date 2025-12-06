import { Scenario } from './types';

// Images from picsum for UI placeholders
export const PORTRAIT_SCENARIOS: Scenario[] = [
  {
    id: 'id-photo-white',
    title: 'Professional ID',
    description: 'Clean white background, business formal attire',
    promptModifier: 'a professional ID photo with a clean white background. The person is wearing a dark business suit. Soft, even studio lighting. High resolution, sharp focus on the face.',
    thumbnailUrl: 'https://picsum.photos/id/1025/150/150'
  },
  {
    id: 'wedding-western',
    title: 'Western Wedding',
    description: 'Classic white wedding dress/suit, romantic lighting',
    promptModifier: 'a romantic wedding photo. The person is wearing elegant western wedding attire (gown or tuxedo). Soft, dreamy bokeh background with flowers. Golden hour lighting.',
    thumbnailUrl: 'https://picsum.photos/id/306/150/150'
  },
  {
    id: 'cyberpunk',
    title: 'Cyberpunk',
    description: 'Neon lights, futuristic city background',
    promptModifier: 'a futuristic cyberpunk portrait. Neon blue and pink lighting. Background is a futuristic rainy city street at night. The person wears tech-wear style clothing.',
    thumbnailUrl: 'https://picsum.photos/id/537/150/150'
  },
  {
    id: 'vintage',
    title: 'Vintage 1920s',
    description: 'Sepia tone, classic film grain',
    promptModifier: 'a vintage 1920s style photograph. Sepia tone, slight film grain. The person is wearing 1920s fashion. Gatsby style background.',
    thumbnailUrl: 'https://picsum.photos/id/435/150/150'
  }
];

export const TRAVEL_SCENARIOS: Scenario[] = [
  {
    id: 'eiffel-tower',
    title: 'Paris, France',
    description: 'Eiffel Tower in the background',
    promptModifier: 'a travel photo in Paris with the Eiffel Tower in the background. Blue sky, sunny day. The person is dressed in smart casual travel attire. Photorealistic.',
    thumbnailUrl: 'https://picsum.photos/id/1018/150/150'
  },
  {
    id: 'santorini',
    title: 'Santorini, Greece',
    description: 'White buildings and blue domes',
    promptModifier: 'a travel photo in Santorini, Greece. Background features white buildings with blue domes and the Aegean sea. Bright sunlight. The person is wearing vacation clothing.',
    thumbnailUrl: 'https://picsum.photos/id/1036/150/150'
  },
  {
    id: 'fuji',
    title: 'Mount Fuji, Japan',
    description: 'Cherry blossoms and the mountain',
    promptModifier: 'a travel photo in Japan with Mount Fuji in the distance. Cherry blossoms (sakura) in the foreground. Soft spring lighting. The person looks happy and relaxed.',
    thumbnailUrl: 'https://picsum.photos/id/1015/150/150'
  },
  {
    id: 'nyc',
    title: 'New York City',
    description: 'Times Square lights',
    promptModifier: 'a travel photo in Times Square, New York City. Bustling background with bright billboards and city lights. Night time. Urban energy.',
    thumbnailUrl: 'https://picsum.photos/id/1076/150/150'
  },
  {
    id: 'great-wall',
    title: 'Great Wall, China',
    description: 'Ancient stone walls, mountain view',
    promptModifier: 'a travel photo at the Great Wall of China. Winding stone walls on mountain ridges. Golden sunset lighting. The person is wearing hiking or casual travel clothes.',
    thumbnailUrl: 'https://picsum.photos/id/1039/150/150' 
  },
  {
    id: 'maldives',
    title: 'Maldives',
    description: 'Overwater bungalows, turquoise sea',
    promptModifier: 'a travel photo in the Maldives. Wooden walkway over turquoise water, luxury bungalows in background. Bright tropical sunlight. The person is wearing summer resort wear.',
    thumbnailUrl: 'https://picsum.photos/id/1041/150/150' 
  },
  {
    id: 'pyramids',
    title: 'Pyramids of Giza',
    description: 'Ancient Egypt, desert sands',
    promptModifier: 'a travel photo at the Pyramids of Giza in Egypt. Ancient pyramids in the background, desert sand. Warm sunlight. The person is wearing light, breathable travel clothes.',
    thumbnailUrl: 'https://picsum.photos/id/1043/150/150'
  },
  {
    id: 'london',
    title: 'London, UK',
    description: 'Big Ben and red bus',
    promptModifier: 'a travel photo in London. Big Ben and a red double-decker bus in the background. Overcast but bright sky. The person is wearing a trench coat or stylish city wear.',
    thumbnailUrl: 'https://picsum.photos/id/1066/150/150'
  },
  {
    id: 'iceland-aurora',
    title: 'Iceland Aurora',
    description: 'Northern lights, snowy landscape',
    promptModifier: 'a travel photo in Iceland under the Aurora Borealis (Northern Lights). Snowy landscape. Night time with green glows in the sky. The person is wearing a warm winter jacket and beanie.',
    thumbnailUrl: 'https://picsum.photos/id/1031/150/150'
  },
  {
    id: 'roman-colosseum',
    title: 'Rome, Italy',
    description: 'The Colosseum, ancient ruins',
    promptModifier: 'a travel photo in Rome outside the Colosseum. Ancient roman architecture. Warm afternoon light. The person is wearing stylish Italian fashion.',
    thumbnailUrl: 'https://picsum.photos/id/1016/150/150'
  },
  {
    id: 'grand-canyon',
    title: 'Grand Canyon, USA',
    description: 'Red rocks, vast canyon',
    promptModifier: 'a travel photo at the Grand Canyon. Vast red rock formations and deep canyons. Harsh midday sun creating dramatic contrast. The person is wearing outdoor adventure clothes.',
    thumbnailUrl: 'https://picsum.photos/id/1019/150/150'
  },
  {
    id: 'kyoto-streets',
    title: 'Kyoto Streets',
    description: 'Traditional wooden buildings',
    promptModifier: 'a travel photo in a traditional street in Kyoto, Japan. Wooden Machiya houses, lanterns. Twilight atmosphere. The person is wearing casual stylish clothes.',
    thumbnailUrl: 'https://picsum.photos/id/1053/150/150'
  }
];

export const MAX_FILE_SIZE_MB = 5;
export const ALLOWED_FILE_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
export type Pet = {
  id: number;
  name: string;
  species: string;
  breed: string;
  age: string;
  sex: string;
  weight: string;
  energy: string;
  color: string;
  size: string;
  photoUrl: string;
  heroBg: string;
  iconBg: string;
  iconColor: string;
  tags: string[];
  health: { label: string; ok: boolean }[];
  about: string;
};

export const petsData: Pet[] = [
  {
    id: 1,
    name: 'Max',
    species: 'Cão',
    breed: 'Labrador',
    age: '4 anos',
    sex: 'Macho',
    weight: '30 kg',
    energy: 'Ativo',
    color: 'Amarelo',
    size: 'Grande',
    photoUrl:
      'https://images.unsplash.com/photo-1537204696486-967f1b7198c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    heroBg: '#FFF7ED',
    iconBg: '#FFEDD5',
    iconColor: '#EA580C',
    tags: ['Brincalhão', 'Leal', 'Energético', 'Adora água'],
    health: [
      { label: 'Vacinação em dia', ok: true },
      { label: 'Castrado', ok: true },
      { label: 'Microchipado', ok: true },
      { label: 'Vermifugado', ok: true },
    ],
    about:
      'Max é um Labrador cheio de energia e amor. Adora brincar no parque e nadar. É muito obediente e carinhoso com toda a família.',
  },
  {
    id: 2,
    name: 'Luna',
    species: 'Gato',
    breed: 'Siamês',
    age: '2 anos',
    sex: 'Fêmea',
    weight: '4 kg',
    energy: 'Calma',
    color: 'Creme e marrom',
    size: 'Pequeno',
    photoUrl:
      'https://images.unsplash.com/photo-1568152950566-c1bf43f4ab28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600',
    heroBg: '#FDF2F8',
    iconBg: '#FCE7F3',
    iconColor: '#DB2777',
    tags: ['Dócil', 'Carinhosa', 'Curiosa', 'Independente'],
    health: [
      { label: 'Vacinação em dia', ok: true },
      { label: 'Castrada', ok: true },
      { label: 'Microchipada', ok: true },
      { label: 'Vermifugada', ok: false },
    ],
    about:
      'Luna é uma gata Siamesa elegante e curiosa. Adora observar o movimento pela janela e ganhar carinho no colo. Muito apegada à sua família.',
  },
];

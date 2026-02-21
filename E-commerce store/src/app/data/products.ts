import { Product } from '../types';

export const products: Product[] = [
  {
    id: '1',
    name: 'Fones de Ouvido Sem Fio Premium',
    description: 'Fones de ouvido sem fio com cancelamento de ruído ativo, bateria de longa duração e áudio de alta qualidade.',
    price: 599.90,
    image: 'https://images.unsplash.com/photo-1695634463848-4db4e47703a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aXJlbGVzcyUyMGhlYWRwaG9uZXMlMjB3aGl0ZXxlbnwxfHx8fDE3NzE1OTkwNjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Eletrônicos',
    rating: 4.8,
    reviews: 234,
    stock: 15
  },
  {
    id: '2',
    name: 'Smartwatch Moderno',
    description: 'Relógio inteligente com monitoramento de saúde, GPS integrado e notificações em tempo real.',
    price: 899.90,
    image: 'https://images.unsplash.com/photo-1762331658023-794dd6a002eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzbWFydHdhdGNoJTIwYmxhY2t8ZW58MXx8fHwxNzcxNjkzNjQyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Eletrônicos',
    rating: 4.6,
    reviews: 189,
    stock: 8
  },
  {
    id: '3',
    name: 'Laptop Pro 15"',
    description: 'Notebook profissional com processador de última geração, 16GB RAM e SSD de 512GB.',
    price: 4499.90,
    image: 'https://images.unsplash.com/flagged/photo-1576697010739-6373b63f3204?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYXB0b3AlMjBjb21wdXRlciUyMGRlc2t8ZW58MXx8fHwxNzcxNjM4MTA5fDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Eletrônicos',
    rating: 4.9,
    reviews: 567,
    stock: 5
  },
  {
    id: '4',
    name: 'Câmera Profissional DSLR',
    description: 'Câmera digital profissional com sensor full-frame, ideal para fotografia de alta qualidade.',
    price: 3299.90,
    image: 'https://images.unsplash.com/photo-1532272478764-53cd1fe53f72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1lcmElMjBwcm9mZXNzaW9uYWwlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzE2NDE2NDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Eletrônicos',
    rating: 4.7,
    reviews: 412,
    stock: 12
  },
  {
    id: '5',
    name: 'Tênis Esportivo Premium',
    description: 'Tênis de corrida com tecnologia de amortecimento avançada e design moderno.',
    price: 449.90,
    image: 'https://images.unsplash.com/photo-1650320079970-b4ee8f0dae33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbmVha2VycyUyMHNob2VzJTIwZmFzaGlvbnxlbnwxfHx8fDE3NzE2NzExNzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Moda',
    rating: 4.5,
    reviews: 321,
    stock: 25
  },
  {
    id: '6',
    name: 'Mochila de Viagem',
    description: 'Mochila resistente à água com múltiplos compartimentos, perfeita para viagens e outdoor.',
    price: 299.90,
    image: 'https://images.unsplash.com/photo-1770563182591-892c3180f66a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWNrcGFjayUyMHRyYXZlbCUyMG91dGRvb3J8ZW58MXx8fHwxNzcxNTgyNzczfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Acessórios',
    rating: 4.4,
    reviews: 156,
    stock: 18
  },
  {
    id: '7',
    name: 'Óculos de Sol Clássico',
    description: 'Óculos de sol com proteção UV400 e design atemporal para todas as ocasiões.',
    price: 249.90,
    image: 'https://images.unsplash.com/photo-1764333327297-0ebfd9fda541?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdW5nbGFzc2VzJTIwZmFzaGlvbiUyMGFjY2Vzc29yeXxlbnwxfHx8fDE3NzE2NTE4MzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Acessórios',
    rating: 4.3,
    reviews: 98,
    stock: 30
  },
  {
    id: '8',
    name: 'Cafeteira Expresso',
    description: 'Máquina de café expresso automática com moedor integrado e sistema de espuma de leite.',
    price: 1299.90,
    image: 'https://images.unsplash.com/photo-1607273177147-e7304c4d5d6c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBtYWtlciUyMGtpdGNoZW58ZW58MXx8fHwxNzcxNjU5ODIxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Casa',
    rating: 4.6,
    reviews: 278,
    stock: 10
  }
];

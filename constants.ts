import { Wrench, Truck, Disc, Recycle, Award, ShieldCheck, Settings, Leaf } from 'lucide-react';
import { ServiceItem, Testimonial, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Início', href: '#home' },
  { label: 'Produtos', href: '#products' },
  { label: 'A Platocom', href: '#about' },
  { label: 'Diferenciais', href: '#features' },
  { label: 'Contato', href: '#contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    title: 'Embreagens Remanufaturadas',
    description: 'Alta performance com custo reduzido. Processo industrial rigoroso que devolve as características originais da peça.',
    icon: Recycle,
    features: ['Custo-benefício superior', 'Garantia de fábrica', 'Sustentabilidade'],
  },
  {
    title: 'Linha Agrícola',
    description: 'Soluções robustas para tratores e colheitadeiras. Peças projetadas para suportar o trabalho pesado no campo.',
    icon: Leaf,
    features: ['Tratores', 'Colheitadeiras', 'Alta durabilidade'],
  },
  {
    title: 'Linha Pesada Rodoviária',
    description: 'Kits de embreagem para caminhões e ônibus. Segurança e confiabilidade para quem vive na estrada.',
    icon: Truck,
    features: ['Caminhões', 'Ônibus', 'Frota Pesada'],
  },
  {
    title: 'Platôs e Discos Novos',
    description: 'Tecnologia de ponta em componentes novos, fabricados com materiais de fricção de alta resistência.',
    icon: Disc,
    features: ['Tecnologia Original', 'Matéria-prima Premium', 'Performance Extrema'],
  },
  {
    title: 'Controle de Qualidade',
    description: 'Laboratório próprio para testes de torque e durabilidade, assegurando o padrão ISO 9001.',
    icon: ShieldCheck,
    features: ['Testes de Carga', 'Balanceamento', 'Rastreabilidade'],
  },
  {
    title: 'Suporte Técnico BH',
    description: 'Distribuição ágil e atendimento especializado em Belo Horizonte e região metropolitana.',
    icon: Wrench,
    features: ['Entrega Rápida', 'Consultoria Técnica', 'Estoque Local'],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'João Silva',
    company: 'Transportadora JS',
    content: 'Utilizamos as embreagens remanufaturadas da Platocom em nossa frota de caminhões há 5 anos. Durabilidade excelente e custo muito menor.',
    image: 'https://picsum.photos/seed/mechanic1/100/100',
  },
  {
    name: 'Marcos Oliveira',
    company: 'Agroforte Fazendas',
    content: 'Na colheita não podemos parar. A linha agrícola da Platocom aguenta o tranco dos nossos tratores. Recomendo pela resistência.',
    image: 'https://picsum.photos/seed/farmer1/100/100',
  },
  {
    name: 'Roberto Mendes',
    company: 'Oficina Diesel Center',
    content: 'Sou mecânico há 20 anos. A qualidade do material de atrito deles é diferenciada. Encaixe perfeito e sem retornos na oficina.',
    image: 'https://picsum.photos/seed/mechanic2/100/100',
  },
];
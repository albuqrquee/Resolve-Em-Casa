import { type WorkshopMaterials } from '../materials';
import { buildBreakerModel, buildMultimeterModel } from './electricalModels';
import { buildDrillModel, buildShowerModel, buildToolboxModel } from './heroModels';
import {
  buildFaucetModel,
  buildResistancePackModel,
  buildSiphonModel,
  buildValveModel,
} from './plumbingModels';
import { type BuiltModel, type ModelId } from './shared';
import {
  buildAnchorScrewModel,
  buildCrossedDriversModel,
  buildPlungerModel,
  buildPtfeTapeModel,
  buildSpiritLevelModel,
  buildTvMountModel,
} from './toolsHardwareModels';

export type { BuiltModel, ExplodablePart, ModelId } from './shared';

export type ModelCategory = 'destaques' | 'hidraulica' | 'eletrica' | 'ferramentas';

export interface ModelCatalogItem {
  id: ModelId;
  name: string;
  shortNote: string;
  category: ModelCategory;
}

export const MODEL_CATEGORIES: { id: ModelCategory; label: string }[] = [
  { id: 'destaques', label: 'Destaques' },
  { id: 'hidraulica', label: 'Hidráulica' },
  { id: 'eletrica', label: 'Elétrica' },
  { id: 'ferramentas', label: 'Ferramentas' },
];

export const MODEL_CATALOG: ModelCatalogItem[] = [
  {
    id: 'shower',
    name: 'Chuveiro com resistência',
    shortNote: 'Chuveiro completo com resistência interna à mostra',
    category: 'destaques',
  },
  {
    id: 'drill',
    name: 'Furadeira laranja com broca',
    shortNote: 'Mandril de aperto rápido e broca helicoidal',
    category: 'destaques',
  },
  {
    id: 'toolbox',
    name: 'Caixa de ferramentas aberta',
    shortNote: 'Com chave de fenda, alicate e martelo dentro',
    category: 'destaques',
  },
  {
    id: 'resistancePack',
    name: 'Resistência na embalagem',
    shortNote: 'Peça avulsa no blister com especificação 220V',
    category: 'hidraulica',
  },
  {
    id: 'siphon',
    name: 'Sifão de pia curvado',
    shortNote: 'Curva em U para instalar ou limpar sem vazamento',
    category: 'hidraulica',
  },
  {
    id: 'faucet',
    name: 'Torneira de cozinha',
    shortNote: 'Bica alta com vedação e alavanca de ¼ de volta',
    category: 'hidraulica',
  },
  {
    id: 'valve',
    name: 'Registro de pressão',
    shortNote: 'Corpo em latão embutido na parede e acabamento',
    category: 'hidraulica',
  },
  {
    id: 'breaker',
    name: 'Disjuntor do quadro',
    shortNote: 'Primeiro item para desligar antes de mexer na elétrica',
    category: 'eletrica',
  },
  {
    id: 'multimeter',
    name: 'Multímetro digital',
    shortNote: 'Medição de tensão e continuidade com pontas de prova',
    category: 'eletrica',
  },
  {
    id: 'anchorScrew',
    name: 'Bucha e parafuso grandes',
    shortNote: 'Bucha expansiva e parafuso lado a lado para fixação',
    category: 'ferramentas',
  },
  {
    id: 'tvMount',
    name: 'Suporte de TV de parede',
    shortNote: 'Base articulada e placa VESA para fixação firme',
    category: 'ferramentas',
  },
  {
    id: 'plunger',
    name: 'Desentupidor de pia',
    shortNote: 'Ventosa sanfonada para desobstruir pia e ralo',
    category: 'hidraulica',
  },
  {
    id: 'ptfeTape',
    name: 'Fita veda-rosca',
    shortNote: 'Rolinho branco essencial para roscas hidráulicas',
    category: 'hidraulica',
  },
  {
    id: 'crossedDrivers',
    name: 'Fenda e Phillips cruzadas',
    shortNote: 'As duas chaves básicas para quase todo reparo',
    category: 'ferramentas',
  },
  {
    id: 'spiritLevel',
    name: 'Nível de bolha amarelo',
    shortNote: 'Para pendurar quadros, prateleiras e TV sem entortar',
    category: 'ferramentas',
  },
];

export function buildWorkshopModel(
  id: ModelId,
  mats: WorkshopMaterials,
  maxAnisotropy: number,
): BuiltModel {
  switch (id) {
    case 'shower':
      return buildShowerModel(mats);
    case 'drill':
      return buildDrillModel(mats);
    case 'toolbox':
      return buildToolboxModel(mats);
    case 'resistancePack':
      return buildResistancePackModel(mats, maxAnisotropy);
    case 'siphon':
      return buildSiphonModel(mats);
    case 'faucet':
      return buildFaucetModel(mats);
    case 'valve':
      return buildValveModel(mats);
    case 'breaker':
      return buildBreakerModel(mats, maxAnisotropy);
    case 'multimeter':
      return buildMultimeterModel(mats, maxAnisotropy);
    case 'anchorScrew':
      return buildAnchorScrewModel(mats);
    case 'tvMount':
      return buildTvMountModel(mats);
    case 'plunger':
      return buildPlungerModel(mats);
    case 'ptfeTape':
      return buildPtfeTapeModel(mats, maxAnisotropy);
    case 'crossedDrivers':
      return buildCrossedDriversModel(mats);
    case 'spiritLevel':
      return buildSpiritLevelModel(mats, maxAnisotropy);
  }
}

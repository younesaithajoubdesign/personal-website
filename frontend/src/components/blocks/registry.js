import { HeadingBlock, ImageBlock, ListBlock, QuoteBlock, TextBlock } from './BasicBlocks.jsx'
import { EmpathyMapBlock, MindMapBlock, PersonaBlock } from './UxBlocks.jsx'

/**
 * Registre des blocs : type (stocké en base par le CMS) → composant React.
 * Ajouter un modèle = 1 composant ici + 1 définition dans cms/app/Blocks/definitions.php.
 */
export const BLOCKS = {
  heading: HeadingBlock,
  text: TextBlock,
  image: ImageBlock,
  quote: QuoteBlock,
  list: ListBlock,
  persona: PersonaBlock,
  empathyMap: EmpathyMapBlock,
  mindmap: MindMapBlock,
}

/**
 * Renders any figure from a theorem file, picking the right scene type.
 * Re-keying (`animKey`) replays the entrance animation when the figure changes.
 */
import type { Figure } from '../content/schema';
import { renderRich } from '../lib/rich';
import { FunctionScene } from './function/FunctionScene';
import { CUSTOM_FIGURES } from './registry';

interface Props {
  figure: Figure;
  animKey: string;
}

export function FigureView({ figure, animKey }: Props) {
  return (
    <figure className="figure" key={animKey}>
      <div className="figure__canvas">
        <SceneSwitch figure={figure} />
      </div>
      {figure.caption && (
        <figcaption className="figure__caption" dangerouslySetInnerHTML={{ __html: renderRich(figure.caption) }} />
      )}
    </figure>
  );
}

function SceneSwitch({ figure }: { figure: Figure }) {
  const { scene } = figure;
  if (scene.type === 'function') return <FunctionScene scene={scene} />;

  const Custom = CUSTOM_FIGURES[scene.component];
  if (!Custom) {
    return <p className="figure__missing">Unknown custom figure “{scene.component}”. Register it in src/figures/registry.ts.</p>;
  }
  return <Custom {...scene.props} />;
}

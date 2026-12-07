import { Assets, type Texture } from "pixi.js";

/**
 * Registers a list of PNG images with Pixi's asset system and preloads them
 * all at once.
 *
 * @typeParam Name The asset names, so the returned textures are typed by name.
 */
export class AssetLoader<Name extends string> {
  private readonly basePath: string;
  private readonly names: readonly Name[];

  /**
   * @param basePath Folder the images are served from.
   * @param names Image file names without the `.png` extension. Each name is also
   *   the asset's alias.
   */
  constructor(basePath: string, names: readonly Name[]) {
    this.basePath = basePath;
    this.names = names;
  }

  /**
   * Loads every image.
   *
   * @param onProgress Called with a value from 0 to 1 as images finish loading.
   * @returns The textures, keyed by asset name.
   */
  async load(
    onProgress?: (progress: number) => void,
  ): Promise<Record<Name, Texture>> {
    await Assets.init({ basePath: this.basePath });

    for (const name of this.names) {
      Assets.add({ alias: name, src: `${name}.png` });
    }

    const textures = await Assets.load<Texture>([...this.names], onProgress);
    return textures as Record<Name, Texture>;
  }
}

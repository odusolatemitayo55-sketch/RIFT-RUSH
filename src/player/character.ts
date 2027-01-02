
import "@babylonjs/loaders/glTF";

import {
  Scene,
  SceneLoader,
  TransformNode,
  AbstractMesh,
  AnimationGroup,
  Vector3
} from "@babylonjs/core";

export class HeroCharacter {
  public root: TransformNode;
  public meshes: AbstractMesh[] = [];
  public animations: AnimationGroup[] = [];

  constructor(
    private scene: Scene,
    private modelFile: string,
    position: Vector3 = Vector3.Zero()
  ) {
    this.root = new TransformNode("heroRoot", scene);
    this.root.position.copyFrom(position);
  }

  async load(): Promise<boolean> {
    try {
      const result = await SceneLoader.ImportMeshAsync(
        "",
        `${import.meta.env.BASE_URL}models/`,
        this.modelFile,
        this.scene
      );

      this.meshes = result.meshes;
      this.animations = result.animationGroups;

      for (const mesh of this.meshes) {
        if (!mesh.parent) {
          mesh.parent = this.root;
        }
      }

      console.log(`${this.modelFile} loaded successfully!`);
      return true;
    } catch (error) {
      console.error("Character loading failed:", error);
      return false;
    }
  }

  playAnimation(name: string): void {
    const animation = this.animations.find(item =>
      item.name.toLowerCase().includes(name.toLowerCase())
    );

    if (animation) {
      this.animations.forEach(item => item.stop());
      animation.start(true);
    }
  }

  dispose(): void {
    this.root.dispose();
  }
}

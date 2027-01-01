
import "@babylonjs/loaders/glTF";

import {
  Scene,
  SceneLoader,
  TransformNode,
  AbstractMesh,
  AnimationGroup
} from "@babylonjs/core";

export class HeroCharacter {
  public root: TransformNode;
  public meshes: AbstractMesh[] = [];
  public animations: AnimationGroup[] = [];

  constructor(private scene: Scene) {
    this.root = new TransformNode("heroRoot", scene);
  }

  async load(): Promise<void> {
    try {
      const result = await SceneLoader.ImportMeshAsync(
        "",
        "/models/",
        "hero.glb",
        this.scene
      );

      this.meshes = result.meshes;
      this.animations = result.animationGroups;

      for (const mesh of this.meshes) {
        if (!mesh.parent) {
          mesh.parent = this.root;
        }
      }

      this.root.position.set(0, 0, 0);

      console.log("RIFT RUSH HERO LOADED!");
    } catch (error) {
      console.error("Hero model could not be loaded:", error);
    }
  }

  playAnimation(name: string): void {
    const animation = this.animations.find(
      item => item.name.toLowerCase().includes(name.toLowerCase())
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

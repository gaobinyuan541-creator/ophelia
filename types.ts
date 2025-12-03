export enum TreeState {
  SCATTERED = 'SCATTERED',
  TREE_SHAPE = 'TREE_SHAPE'
}

export interface Coordinates {
  x: number;
  y: number;
  z: number;
}

export interface DualPosition {
  scatter: Float32Array;
  tree: Float32Array;
}

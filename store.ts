import { create } from 'zustand';
import { TreeState } from './types';

interface AppState {
  viewState: TreeState;
  setViewState: (state: TreeState) => void;
  toggleState: () => void;
}

export const useStore = create<AppState>((set) => ({
  viewState: TreeState.TREE_SHAPE,
  setViewState: (state) => set({ viewState: state }),
  toggleState: () => set((state) => ({
    viewState: state.viewState === TreeState.TREE_SHAPE ? TreeState.SCATTERED : TreeState.TREE_SHAPE
  })),
}));
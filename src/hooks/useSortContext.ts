import React, {useContext} from 'react';
import type {DraggableItem, RelativePlacement} from "../types.ts";


export interface ContextDescriptor {
    active: DraggableItem | null
    setActive: (item: DraggableItem | null) => void
    over: DraggableItem & { place: RelativePlacement } | null
    setOver: (item: DraggableItem & { place: RelativePlacement } | null) => void
    items: Map<string, DraggableItem>
    dragOverlayRef: React.RefObject<HTMLDivElement | null>
    addItem: (id: string, el: HTMLElement) => void
    trackPosition: (y: number) => void
}

export const Context = React.createContext<ContextDescriptor>({
    active: null,
    setActive: () => {
    },
    over: null,
    setOver: () => {
    },
    items: new Map(),
    dragOverlayRef: React.createRef(),
    addItem: () => {
    },
    trackPosition: () => {
    }
});

export const useSortContext = () => useContext(Context)

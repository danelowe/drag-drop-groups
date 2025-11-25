import React, {useEffect, useMemo, useRef, useState} from 'react';
import {Context} from "../hooks/useSortContext.ts";
import type {DraggableItem, Item, RelativePlacement} from "../types.ts";


export const SortContext: React.FC<React.PropsWithChildren<{ items: Item[] }>> = ({items, children}) => {
    const [active, setActive] = useState<DraggableItem | null>(null)
    const [over, setOver] = useState<DraggableItem & { place: RelativePlacement } | null>(null)
    const dragOverlayRef = useRef<HTMLDivElement>(null)
    const itemElements = useMemo(() => new Map<string, HTMLElement>(), [])
    const itemsMap = useMemo<Map<string, DraggableItem>>(() => new Map(), [])

    const trackPosition = useMemo(() => (y: number) => {
        const el = dragOverlayRef.current;
        if (el) {
            el.style.top = `${y}px`;
        }
    }, [])

    const addItem = useMemo(() => (id: string, el: HTMLElement) => {
        // eslint-disable-next-line react-hooks/immutability
        itemElements.set(id, el)
    }, [itemElements])

    useEffect(() => {
        // eslint-disable-next-line react-hooks/immutability
        itemsMap.clear()
        for (const item of augmentItems(items, itemElements)) {
            itemsMap.set(item.id, item)
        }
    }, [items, itemElements, itemsMap])


    return <Context.Provider
        value={{active, setActive, over, setOver, items: itemsMap, dragOverlayRef, addItem, trackPosition}}>
        {children}
    </Context.Provider>
}

const augmentItems = (items: Item[], itemElements: Map<string, HTMLElement>, parent?: DraggableItem): DraggableItem[] => {
    return items.flatMap((item) => {
        const el = itemElements.get(item.id)
        if (el) {
            const augmented: DraggableItem = {...item, height: el.offsetHeight, top: el.offsetTop, parent, children: []}
            augmented.children = augmentItems(item.children ?? [], itemElements, augmented)
            return [augmented, ...augmented.children]
        }
        return []
    }).sort((a, b) => a.top - b.top)
}
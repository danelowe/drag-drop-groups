import type {DraggableItem, RelativePlacement, Transform} from "../types.ts";
import {useSortContext} from "./useSortContext.ts";
import {type DragEventHandler, useMemo} from "react";

type GetTransformParams = {
    item: DraggableItem,
    over: DraggableItem & { place: RelativePlacement } | undefined,
    active: DraggableItem
}

export const useSortable = (id: string) => {
    const {setActive, setOver, items, active, over, addItem, trackPosition} = useSortContext()
    const ref = useMemo(() => (el: HTMLDivElement | null) => {
        if (el) {
            addItem(id, el)
        }
    }, [id, addItem])
    // eslint-disable-next-line react-hooks/preserve-manual-memoization
    const transform = useMemo(() => {
        const item = items.get(id)
        if (!active || !over || !item) {
            return null;
        }
        return getTransform({item, over, active})
    }, [items, active?.id, over?.id, over?.place, id])
    const onDragStart: DragEventHandler<HTMLDivElement> = (e) => {
        e.stopPropagation();
        setActive(items.get(id) ?? null)
        e.dataTransfer?.setDragImage(document.createElement("div"), 0, 0)
    }
    const onDragEnd: DragEventHandler<HTMLDivElement> = () => {
    }
    const onDragOver: DragEventHandler<HTMLDivElement> = (e) => {
        e.preventDefault();
        e.stopPropagation();
        trackPosition(e.clientY)
        const item = items.get(id)
        if (!item) {
            return
        }
        if (item.id === active?.id) {
            return
        }
        if (item.parent && active?.type === "group") {
            return
        }
        // If the pointer is in the top half of the item, move it before it.
        // Otherwise, move it after it.
        const rect = e.currentTarget.getBoundingClientRect()
        const y = e.clientY - rect.top
        const place = y < rect.height / 2 ? "before" : "after"
        setOver({...item, place})
    }

    const transition = active ? 'transform 0.2s ease, padding-bottom 0.2s ease' : undefined

    return {listeners: {onDragStart, onDragOver, onDragEnd}, transform, transition, ref}
}

const isBefore = (item: DraggableItem & { place: RelativePlacement }, reference: DraggableItem) => {
    return item.top < reference.top || (item.id === reference.id && item.place === "before")
}

const getTransform = ({item, over, active}: GetTransformParams): Transform | null => {
    if (over && over.id === active.id) {
        return null;
    }

    const itemGap = 8;
    const activeHeight = active.height + itemGap;
    const activeWasBeforeOver = over && active.top < over?.top

    // This is the item being dragged. Move it to where it is being plopped.
    if (item.id === active.id) {
        if (!over) {
            return null;
        }

        const overParentHasGrown = over.parent && over.parent.id !== active.parent?.id;
        // If we're moving out of a group, the parent may move down to accommodate, and so our offset will need be adjusted.
        // However, if we're moving into another group, then the group grows, and so we don't need to adjust the offset.'
        const placingBeforeOwnParent = item.parent && !over.parent && isBefore(over, item.parent);
        let y = over.place === "before" ? over.top - active.top : over.top + over.height + itemGap - active.top
        y = over.place === "inside" ? (over.top + 48 + itemGap) - active.top : y
        y = activeWasBeforeOver ? y - activeHeight : y
        y = overParentHasGrown && !activeWasBeforeOver ? y - activeHeight : y
        y = placingBeforeOwnParent ? y - activeHeight : y

        return {y, height: 0};
    }

    let height = 0;
    if (active.parent?.id !== item.id && over?.parent?.id === item.id) {
        height = activeHeight;
    } else if (active.parent?.id === item.id && over?.parent?.id !== item.id) {
        height = -activeHeight;
    }

    const activeWasBeforeItem = active.top < item.top
    // While dragging into a group might grow the group, the translate is relative to the item's position,
    // And growing the group already offsets the item's position.
    const placeBeforeThisInSameLevel = over
        && over.parent?.id === item.parent?.id
        && isBefore(over, item)
    const hasNewGapBefore = activeWasBeforeItem && item.parent?.id === active.parent?.id

    let y = hasNewGapBefore ? -activeHeight : 0;
    y = placeBeforeThisInSameLevel ? y + activeHeight : y

    return {y, height};
}

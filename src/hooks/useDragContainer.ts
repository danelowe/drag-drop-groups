import type {DragEventHandler, SetStateAction} from "react";
import type {Item} from "../types.ts";
import {useSortContext} from "./useSortContext.ts";
import {buildTree, flattenTree} from "../helpers.ts";

type Props = {
    setItems: (items: SetStateAction<Item[]>) => void
}

export const useDragContainer = ({setItems}: Props) => {
    const {trackPosition, setActive, setOver, active, over} = useSortContext()
    const onDragOver: DragEventHandler<HTMLDivElement> = (e) => trackPosition(e.clientY)
    const onDragEnd: DragEventHandler<HTMLDivElement> = () => {
        if (active && over && active.id !== over.id) {
            setItems((v) => {
                const items = flattenTree(v)
                const activeIndex = items.findIndex(i => i.id === active.id)
                let index = items.findIndex(i => i.id === over.id)
                index = index > activeIndex ? index - 1 : index
                index = over.place === "before" ? index : index + 1
                const parentId = over.place === "inside" ? over.id : over.parent?.id
                const item = {...items.splice(activeIndex, 1)[0], parentId};
                items.splice(
                    index,
                    0,
                    item
                );
                return buildTree(items);
            });
        }

        setActive(null)
        setOver(null)

    }

    return {listeners: {onDragOver, onDragEnd}}
}

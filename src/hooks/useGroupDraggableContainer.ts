import type {Item} from "../types.ts";
import {useSortContext} from "./useSortContext.ts";
import {type DragEventHandler, useMemo} from "react";
import {useSortable} from "./useSortable.ts";

type Props = { item: Item, draggable?: boolean }
export const useGroupDraggableContainer = ({item, draggable}: Props) => {
    const {transform} = useSortable(item.id)
    const {trackPosition, setOver, items} = useSortContext()

    const onDragOver: DragEventHandler<HTMLDivElement> | undefined = useMemo(() =>
            draggable
                ? (e) => {
                    e.preventDefault();
                    e.stopPropagation();

                    const over = items.get(item.id)
                    if (over && !item.children?.length) {
                        setOver({...over, place: "inside"})
                    }

                    trackPosition(e.clientY)
                }
                : undefined,
        [draggable, items, item, trackPosition, setOver])

    return {listeners: {onDragOver}, margin: `${transform?.height ?? 0}px`}
}

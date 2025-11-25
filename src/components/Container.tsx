import React, {type SetStateAction} from "react";
import type {Item} from "../types.ts";
import {useSortContext} from "../hooks/useSortContext.ts";
import {GroupInner} from "./Group.tsx";
import {ItemInner} from "./Item.tsx";
import {DragOverlay} from "./DragOverlay.tsx";
import {useDragContainer} from "../hooks/useDragContainer.ts";

export const Container: React.FC<{
    children: React.ReactNode,
    setItems: (items: SetStateAction<Item[]>) => void
}> = ({children, setItems}) => {
    const {listeners} = useDragContainer({setItems})
    const {active} = useSortContext()
    return (
        <div {...listeners}>
            <DragOverlay>
                {active && (active.type === "group" ? <GroupInner item={active}/> : <ItemInner item={active}/>)}
            </DragOverlay>
            {children}
        </div>
    )
}

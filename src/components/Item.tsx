import React from 'react';
import type {Item} from "../types.ts";
import {useSortable} from "../hooks/useSortable.ts";
import {translate} from "../helpers.ts";

export const ItemDraggable: React.FC<{ item: Item }> = ({item}) => {
    const {listeners, transform, transition, ref} = useSortable(item.id)
    return (
        <div
            draggable
            id={item.id}
            ref={ref}
            style={{zIndex: 10, transform: translate(transform), transition}}
            {...listeners}
        >
            <ItemInner item={item}/>
        </div>
    )
}

export const ItemInner = ({item}: { item: Item }) => (
    <div
        style={{
            background: "#fafafa",
            borderRadius: "0.25rem",
            height: "48px",
            width: "100%",
            flexShrink: 0,
        }}
    >{item.id}
    </div>
)


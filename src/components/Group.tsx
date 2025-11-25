import type {Item} from "../types.ts";
import React from "react";
import {useSortable} from "../hooks/useSortable.ts";
import {ItemDraggable, ItemInner} from "./Item.tsx";
import {translate} from "../helpers.ts";
import {useGroupDraggableContainer} from "../hooks/useGroupDraggableContainer.ts";

export const GroupDraggable: React.FC<{ item: Item }> = ({item}) => {
    const {listeners, transform, transition, ref} = useSortable(item.id)
    return (
        <div
            draggable
            id={item.id}
            ref={ref}
            style={{transform: translate(transform), transition}}
            {...listeners}
        >
            <GroupInner item={item} draggable/>
        </div>
    )
}

export const GroupInner = ({draggable, item}: { draggable?: boolean, item: Item }) => {
    const {listeners, margin} = useGroupDraggableContainer({item, draggable})
    return (
        <div
            style={{
                background: "#fafafa",
                borderRadius: "0.25rem",
                width: "100%",
            }}
        >
            <div
                style={{height: "48px"}}
            >{item.id}
            </div>
            <div
                style={{
                    background: "#eee",
                    borderRadius: "0.25rem",
                    padding: "0.5rem",
                }}
                {...listeners}
            >
                <div style={{
                    marginBottom: margin,
                    overflow: "visible",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                }}>
                    {item.children?.length ? (
                        item.children.map((i) => draggable ? <ItemDraggable key={i.id} item={i}/> :
                            <ItemInner key={i.id} item={i}/>)
                    ) : (
                        <div style={{height: "48px"}}>Drop items here</div>
                    )}
                </div>
            </div>
        </div>
    )
}

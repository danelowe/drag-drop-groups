export type FlatItem = { id: string, type: "item" | "group", parentId?: string }

export type Item = {
    id: string
    type: "item" | "group"
    children?: Item[]
}

export type DraggableItem = Item & {
    height: number,
    top: number,
    children: DraggableItem[],
    parent: DraggableItem | undefined
}

export type RelativePlacement = "before" | "after" | "inside"


export type Transform = { y: number, height: number }
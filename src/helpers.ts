import type {FlatItem, Item, Transform} from "./types.ts";

const getChildren = (children: Map<string, Item[]>, parentId: string) => {
    const v = children.get(parentId)
    if (v) {
        return v
    } else {
        const nv: Item[] = []
        children.set(parentId, nv)
        return nv
    }
}

export const buildTree = (items: FlatItem[]): Item[] => {
    const children = new Map<string, Item[]>;
    const top = [];
    for (const item of items) {
        if (item.parentId) {
            getChildren(children, item.parentId).push(item)
        } else {
            top.push({...item, children: getChildren(children, item.id)})
        }
    }
    return top
}

export const flattenTree = (items: Item[]): Item[] => items.flatMap(i => {
    const {children, ...item} = i;
    return [item, ...(children ?? []).map(c => ({...c, parentId: item.id}))]
})

export const translate = (transform: Transform | null) =>
    transform ? `translate3d(0px, ${Math.round(transform.y)}px, 0)` : undefined;
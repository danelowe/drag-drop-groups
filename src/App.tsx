import {useState} from 'react'
import {SortContext} from "./components/SortContext.tsx";
import {Container} from "./components/Container.tsx";
import {GroupDraggable} from "./components/Group.tsx";
import {ItemDraggable} from "./components/Item.tsx";
import type {Item} from "./types.ts";
import {buildTree} from "./helpers.ts";

function App() {
    const [items, setItems] = useState<Item[]>(() =>
        buildTree([
            {id: "one", type: "item"},
            {id: "two", type: "item"},
            {id: "three", type: "item"},
            {id: "four_g", type: "group"},
            {id: "4ga", parentId: "four_g", type: "item"},
            {id: "4gb", parentId: "four_g", type: "item"},
            {id: "five", type: "item"},
            {id: "six", type: "item"},
            {id: "seven", type: "group"},
            {id: "seven_o_nine", parentId: "seven", type: "item"},
            {id: "seven_o_ten", parentId: "seven", type: "item"},
            {id: "seven_o_clown", parentId: "seven", type: "item"},
            {id: "eight", type: "item"},
            {id: "pieces_of_eight", type: "group"},
            {id: "nine", type: "item"},
        ]))

    return (
        <SortContext items={items}>
            <Container setItems={setItems}>
                <div style={{display: "flex", flexDirection: "column", gap: "8px", width: "200px"}}>
                    {items.map(item => item.type === "group"
                        ? <GroupDraggable key={item.id} item={item}/>
                        : <ItemDraggable key={item.id} item={item}/>)}
                </div>
            </Container>
        </SortContext>
    );
}

export default App

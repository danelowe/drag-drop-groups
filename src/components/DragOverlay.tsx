import React from "react";
import {useSortContext} from "../hooks/useSortContext.ts";

export const DragOverlay: React.FC<React.PropsWithChildren> = ({children}) => {
    const {active, dragOverlayRef} = useSortContext()
    return active && (
        <div style={{
            position: "fixed",
            zIndex: 20,
            transform: "translate3d(0, -50%, 0)",
            pointerEvents: "none",
            width: "200px"
        }} ref={dragOverlayRef}>
            {children}
        </div>
    )
}

# Drag & Drop Groups

A rough prototype for creating a sortable list where the items can be moved in and out of groups.

Using native drag and drop API, dnd-kit it poses a few challenges:

Using custom sorting strategies and custom collision detection for dnd-kit can get us 80% of the way there,
but we're working against dnd-kit's cached rectangle model.

dnd-kit maintains a list of rectangles for collision detection and placement.
With a single item being dragged, this usually does not need to be recalculated during dragging operation.
However, moving in and out of groups can cause the positions to change in ways that matter.
Calculating the new positions updates React state, which can cause it to bail if done enough during a render.
It can also be unpredictable due to transitions and rendering affecting the position.

dnd-kit's useSortable() is also based on indexes  
and relies on moving items to the side of the 'over' item opposite where the drag started.
This helps it allow dragging to any position, including the start and end of the list.
However, with groups, we also have additional positions to consider, such as the start and end of a group.

Collision detection needs to either be based on top/bottom corners of a group,
or ignore the group when dragging over its child container and set position based on which end of the group it's over.

The group's child container needs to grow/shrink to accommodate items being dragged into/out of it.

dnd-kit is not designed to have the list updated while dragging.
Updating React state either in dnd-kit or any custom solution will cause jankiness and UI glitches.




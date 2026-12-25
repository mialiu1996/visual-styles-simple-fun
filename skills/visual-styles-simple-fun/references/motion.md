# Motion and scroll

## Motion defaults

Use eased transforms, clipping, and opacity for changes of state. The Ölme site uses `cubic-bezier(.22, 1, .36, 1)` for short UI transitions, roughly 220–350 ms. Its section reveal lifts the block about 14 px and fades it in once. Reserve longer choreography for a scroll-linked sequence. Pick the smallest set of effects that serves the page.

Use native scrolling, a sticky frame, and progress measured over a bounded section. CSS handles layering and layout. If a sequence needs measured geometry or a continuously changing shape, calculate it in JavaScript or the project's existing motion system. Batch animation updates with `requestAnimationFrame` and refresh measurements on layout changes rather than reading layout after every style write.

## Hero to header

The Ölme intro briefly expands a disc shape into a reveal. Use a short opening wipe when the project already has a meaningful motif and the reveal helps stage the first frame. Show the poster or content when media is slow or unavailable and bypass the wipe for reduced motion.

1. Show a large name over a poster or full-bleed hero. Keep a fixed or sticky header position available for the compact name.
2. As the hero scrolls, slide the display name behind its clip and bring the intro into view. Reveal the compact name in the header after the reader can see the intro. A small media zoom can add depth if the frame has room.
3. At the handoff, restore ordinary scrolling and let the header take the active section's color and title. Keep a discernible current page in the navigation. If using video, use available project media, start muted when autoplay is appropriate, and supply a still or static layout.

## Wide portrait to floating image

This sequence preserves the source image, the text layout, and continuous scroll. Use the About screenshots in [the design reference](design-system.md) to compare the middle and end states.

1. Reserve the full-width image's starting height in the document. Make the image frame sticky below the header within the biography section. Keep the text in its own normal-flow column.
2. Measure the starting crop and enough room for the final crop after accounting for the copy, gutters, and viewport height. On scroll, use section-local progress between 0 and 1. Start as a full-width rectangle, shrink and move right while the image remains above the ascending text, then settle the crop alongside the first paragraph. Compute the moving crop against the actual scroll position while easing the image's travel. This avoids covering the copy when a wheel step moves it quickly.
3. Clip the **frame** to create the liquid effect and translate/scale the image inside it without stretching. Animate a rounded, inward ripple around the crop using a Bézier `clip-path: path(...)`. Vary corner radii and edge crests with scroll phase. A simple envelope such as `sin(π × progress)²` makes the wave strongest between the endpoints and zero when it rests. Clamp the control points inside the crop so the silhouette avoids the text. An inset crop handles browsers without path clipping.
4. Keep the final image pinned beside the text while the section is active. Release it before the footer. For a sticky frame taller than the final crop, use the visible crop's bottom to time the exit so the empty part of the frame doesn't end the pin early. Run the same progression backward on scroll up.
5. Turn off floating motion when available width, viewport height, or reduced-motion preference calls for the stacked image and copy. Clear the frame's inline clip and transform when deactivating the effect.

To soften wheel steps, ease the current progress toward scroll progress with a short, elapsed-time-based response. Start around the source site's 65 ms time constant. Bound the lag where the text needs clearance and stop frame updates when the values converge. Keep the ripple proportional to crop size. The face or other focal point should remain readable throughout.

## Horizontal collection

Use a native horizontal overflow strip of clearly interactive items. Leave some neighboring artwork visible to suggest more content. Keep title and metadata near the item in focus. Give keyboard users an equivalent way to move and open the selection.

A continuous loop is optional. For a loop, map scroll position to real items, use visual duplicates outside the accessible tab order, and recenter by one full set at matching positions. Derive a small rise or tilt from distance to the viewport center. Keep the decoration light and disable motion-specific transforms for reduced motion. A click or keyboard activation may open a detail panel. Ensure touch users can still scroll past the section vertically.

## Verify the choreography

Try slow scroll, a large wheel step, reverse scroll, resize midway, and reaching the footer. On phones, test short and tall viewports. Confirm the layout and links are usable with motion and autoplay disabled. Check focus on opened menus or dialogs, and test that the reveal or sticky frame leaves the next section's controls reachable.

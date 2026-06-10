import ReactDOM from "react-dom/client";
import React from "react";
import { DndContext, useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

const App = () => {
  return (
    <DndContext onDragStart={(e) => console.log("drag start", e)}>
      <Root />
    </DndContext>
  );
};

function Root() {
  const [scrollTop, setScrollTop] = React.useState(0);
  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  };
  const { setNodeRef, listeners, transform, attributes } = useDraggable({
    id: "draggable",
  });
  console.log(listeners);
  return (
    <div
      style={{
        padding: "16px",
        height: "200px",
        overflowY: "scroll",
        border: "1px solid red",
      }}
      onScroll={onScroll}
    >
      <div style={{ height: "1000px", border: "1px solid green" }}>
        Scroll Top: {scrollTop}
      </div>
      <button
        ref={setNodeRef}
        style={{
          transform: CSS.Translate.toString(transform),
        }}
        {...listeners}
        {...attributes}
      >
        Draggable Bottom
      </button>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(<App />);

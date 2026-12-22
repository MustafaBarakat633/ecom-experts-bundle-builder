import { useLayoutEffect, useRef, useId, useState } from "react";
import Cameras from "./accordion-contents/Cameras";

const accordionData = [
  {
    id: 1,
    icon: "/images/accordion-icons/cameras.svg",
    title: "Choose your cameras",
    content: <Cameras />,
  },
  {
    id: 2,
    icon: "/images/accordion-icons/plan.svg",
    title: "Choose your plan",
    content: "Content for Accordion Item 2",
  },
  {
    id: 3,
    icon: "/images/accordion-icons/sensors.svg",
    title: "Choose your sensors",
    content: "Content for Accordion Item 3",
  },
  {
    id: 4,
    icon: "/images/accordion-icons/extra-protection.svg",
    title: "Add extra protection",
    content: "Content for Accordion Item 4",
  },
];

export default function Accordion() {
  const [expandedId, setExpandedId] = useState(1);
  const headerRefs = useRef([]);

  function handleToggle(id) {
    setExpandedId((prev) => (prev === id ? null : id));
  }

  function handleNextStep(i) {
    const nextStep = accordionData[i + 1];

    if (!nextStep) return;

    headerRefs.current[i + 1]?.focus({ preventScroll: true });
    setExpandedId(nextStep.id);
  }

  return (
    <section className="flex flex-col">
      {accordionData.map((e, i, arr) => (
        <AccordionItem
          key={e.id}
          {...e}
          headerRef={(element) => {
            headerRefs.current[i] = element;
          }}
          step={i + 1}
          length={arr.length}
          isExpanded={expandedId === e.id}
          onToggle={() => handleToggle(e.id)}
          nextStepTitle={arr[i + 1]?.title}
          onNextStep={() => handleNextStep(i)}
        />
      ))}
    </section>
  );
}

function AccordionItem({
  icon,
  title,
  content,
  isExpanded,
  step,
  length,
  onToggle,
  nextStepTitle,
  onNextStep,
  headerRef,
}) {
  const btnRef = useRef(null);
  const contentRef = useRef(null);

  const [heights, setHeights] = useState({
    button: 0,
    content: 0,
  });

  useLayoutEffect(() => {
    const button = btnRef.current;
    const contentElement = contentRef.current;

    if (!button || !contentElement) return;

    const updateHeights = () => {
      const buttonHeight = button.getBoundingClientRect().height;
      const contentHeight = contentElement.getBoundingClientRect().height;

      setHeights((prev) => {
        if (prev.button === buttonHeight && prev.content === contentHeight) {
          return prev;
        }

        return {
          button: buttonHeight,
          content: contentHeight,
        };
      });
    };

    updateHeights();

    const observer = new ResizeObserver(updateHeights);

    observer.observe(button);
    observer.observe(contentElement);

    return () => observer.disconnect();
  }, []);

  const maxHeight = isExpanded
    ? heights.button + heights.content
    : heights.button;

  const panelId = useId();

  return (
    <div
      className={`
        overflow-hidden
        transition-[max-height,background-color,border-radius] duration-300 ease-in-out
        ${isExpanded ? "bg-surface-accent sm:rounded-[10px]" : ""}`}
      style={{ maxHeight: `${maxHeight}px` }}
    >
      <h2>
        <button
          ref={(element) => {
            btnRef.current = element;
            headerRef?.(element);
          }}
          type="button"
          className="w-full cursor-pointer hover:bg-surface-accent sm:hover:rounded-[10px] duration-300"
          onClick={onToggle}
          aria-expanded={isExpanded}
          aria-controls={panelId}
        >
          <span className="block uppercase tracking-widest px-3.75 py-1.25 text-[10px] text-start">
            Step {step} of {length}
          </span>

          <span
            className={`
            flex justify-between max-[345px]:justify-center items-center gap-3 flex-wrap
            duration-300 transition
            px-3.75 py-5
          border-y-black border-y-[0.5px] ${isExpanded ? "border-b-transparent" : ""}`}
          >
            <span className="flex items-center gap-2">
              <img src={icon} alt="" aria-hidden="true" />
              <span className="text-[18px] font-bold">{title}</span>
            </span>

            <span className="flex items-center gap-1 text-primary">
              <span
                className={`
                inline-block overflow-hidden whitespace-nowrap
                transition-[max-width,opacity] duration-300 ease-in-out
                ${isExpanded ? "max-w-24 opacity-100" : "max-w-0 opacity-0"}
              `}
                aria-hidden={!isExpanded}
              >
                2 selected
              </span>
              <img
                src="/images/accordion-icons/chevron.svg"
                alt=""
                aria-hidden="true"
                className={`transition-transform duration-300 ${
                  isExpanded ? "rotate-180" : ""
                }`}
              />
            </span>
          </span>
        </button>
      </h2>

      <div
        ref={contentRef}
        className={`transition-opacity duration-300 p-3.75 pt-0 ${
          isExpanded ? "opacity-100" : "opacity-0"
        }`}
        aria-hidden={!isExpanded}
        inert={!isExpanded}
        id={panelId}
      >
        <div className="grid gap-3.75 grid-cols-[repeat(auto-fit,minmax(232px,1fr))] desktop:grid-cols-2 desktop:flex flex-wrap justify-center">
          {content}
        </div>
        {step < length && (
          <div className="text-center mt-3.75">
            <button
              type="button"
              onClick={onNextStep}
              className="
                text-primary
                px-6 py-1.25
                border border-primary rounded-[7px]
                font-semibold
                cursor-pointer
                hover:bg-primary/10 duration-300"
            >
              Next: {nextStepTitle}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function QuantityStepper({ bgColor }) {
  let btnClasses =
    "rounded-sm w-5 h-5 inline-flex justify-center items-center cursor-pointer border-transparent disabled:cursor-not-allowed";
  let txtColor;
  let borderWidth;
  let borderColor;

  let isDisabled = false;

  if (bgColor === "white") {
    txtColor = "#575757";
    borderWidth = 1;

    if (isDisabled) {
      bgColor = "#F1F1F2";
      borderColor = "#CED6DE";
    }
  } else {
    txtColor = "#525963";
    borderWidth = 2;

    if (isDisabled) {
      bgColor = "white";
      borderColor = "#E6EBF0";
      txtColor = "#CED6DE";
    }
  }

  let styleObject = {
    backgroundColor: bgColor,
    color: txtColor,
    borderWidth: borderWidth,
    borderColor: borderColor || "transparent",
  };

  return (
    <div className="flex items-center gap-1.5" style={{ color: txtColor }}>
      <button
        type="button"
        disabled={isDisabled}
        className={btnClasses}
        style={styleObject}
      >
        <svg
          width="8"
          height="2"
          viewBox="0 0 8 2"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7.33333 1.6H0.666667C0.489856 1.6 0.320286 1.51571 0.195262 1.36569C0.0702379 1.21566 0 1.01217 0 0.8C0 0.587827 0.0702379 0.384344 0.195262 0.234315C0.320286 0.0842856 0.489856 0 0.666667 0H7.33333C7.51014 0 7.67971 0.0842856 7.80474 0.234315C7.92976 0.384344 8 0.587827 8 0.8C8 1.01217 7.92976 1.21566 7.80474 1.36569C7.67971 1.51571 7.51014 1.6 7.33333 1.6Z"
            fill={txtColor}
          />
        </svg>
      </button>

      <span className="text-black">1</span>

      <button
        type="button"
        disabled={isDisabled}
        className={btnClasses}
        style={styleObject}
      >
        <svg
          width="8"
          height="8"
          viewBox="0 0 8 8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M7.33333 3.33333H4.66667V0.666667C4.66667 0.489856 4.59643 0.320286 4.4714 0.195262C4.34638 0.0702379 4.17681 0 4 0C3.82319 0 3.65362 0.0702379 3.5286 0.195262C3.40357 0.320286 3.33333 0.489856 3.33333 0.666667V3.33333H0.666667C0.489856 3.33333 0.320286 3.40357 0.195262 3.5286C0.0702379 3.65362 0 3.82319 0 4C0 4.17681 0.0702379 4.34638 0.195262 4.4714C0.320286 4.59643 0.489856 4.66667 0.666667 4.66667H3.33333V7.33333C3.33333 7.51014 3.40357 7.67971 3.5286 7.80474C3.65362 7.92976 3.82319 8 4 8C4.17681 8 4.34638 7.92976 4.4714 7.80474C4.59643 7.67971 4.66667 7.51014 4.66667 7.33333V4.66667H7.33333C7.51014 4.66667 7.67971 4.59643 7.80474 4.4714C7.92976 4.34638 8 4.17681 8 4C8 3.82319 7.92976 3.65362 7.80474 3.5286C7.67971 3.40357 7.51014 3.33333 7.33333 3.33333Z"
            fill={txtColor}
          />
        </svg>
      </button>
    </div>
  );
}

import type { FC } from "react";

interface ICustomBtn {
  width: number;
  height: number;
  text: string;
  center?: boolean;
}

const CustomBtn: FC<ICustomBtn> = ({ width, height, text, center }) => {
  return (
    <>
      <button
        className="custom__btn"
        style={{
          maxWidth: width,
          height,
          marginLeft: center ? "auto" : "",
          marginRight: center ? "auto" : "",
        }}
      >
        {text}
      </button>
    </>
  );
};

export default CustomBtn;

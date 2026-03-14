import type { FC, ReactNode } from "react";
import { LogoIcon } from "../utils/img";
import "./Layouts.scss";
interface ILayoutForm {
  children: ReactNode;
}

const LayoutForm: FC<ILayoutForm> = ({ children }) => {
  return (
    <>
      <div className="layoutForm">
        <div className="layoutForm__left">
          <img src={LogoIcon} alt="" />
        </div>
        <div className="layoutForm__right">{children}</div>
      </div>
    </>
  );
};

export default LayoutForm;

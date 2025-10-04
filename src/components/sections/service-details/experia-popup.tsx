"use client";

import React from "react";
import PopupWrapper from "./popup-wrapper";

interface props {
  children: React.ReactNode;
  trigger: React.ReactNode;
}
const ExperiaPopup = ({ children, trigger }: props) => {
  return (
    <PopupWrapper trigger={trigger}>
      {(close: () => void) => (
        <div className="custom-modal position-relative">
          <button className="modal-close" onClick={close}>
            &times;
          </button>
          <div className="modal-content">{children}</div>
        </div>
      )}
    </PopupWrapper>
  );
};

export default ExperiaPopup;

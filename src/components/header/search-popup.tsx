import { Dispatch, SetStateAction } from "react";

interface props {
  setSearchPopup: Dispatch<SetStateAction<boolean>>;
  isActive: boolean;
}
export default function SearchPopup({ setSearchPopup, isActive }: props) {
  return (
    <div className={` search-popup ${isActive && " search-active"} `}>
      <span className="search-back-drop" />
      <div className="search-inner">
        <div className="container">
          <div className="upper-text">
            <div className="text">Search for anything.</div>
            <button
              className="close-search"
              onClick={() => setSearchPopup(false)}
            >
              <span className="la la-times" />
            </button>
          </div>
          <form method="post" action="/">
            <div className="form-group">
              <input
                type="search"
                name="search-field"
                placeholder="Search..."
                required
              />
              <button type="submit">
                <i className="la la-search" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

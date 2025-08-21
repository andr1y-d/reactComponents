import {useEffect, useState} from "react";
import './toast.css';
import PropTypes from "prop-types";

import { ReactComponent as CloseIcon } from '../../stories/assets/Toast/closeIcon.svg';

const typeClasses = {
  success: "success",
  info: "info",
  warning: "warning",
  error: "error",
};

export const Toast = ({id, type, title, message, duration = 4000, onClose, closable = true,}) => {

  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (duration) {
      const timer = setTimeout(() => {
        setVisible(false);
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [duration]);

  const handleTransitionEnd = () => {
    if (!visible) {
      onClose?.(id);
    }
  };

  return (
    <div className="toast-container">
      <div className={`card ${typeClasses[type]} ${visible ? "show" : "hide"}`} onTransitionEnd={handleTransitionEnd}>
        <div>
          <div><h4>{title}</h4></div>
          <div>{message}</div>
        </div>
        <div>
          {
            closable
            &&
            <div  onClick={() => setVisible(false)}>
              <CloseIcon className="icon" />
            </div>
          }
        </div>
      </div>
    </div>
  );
};

Toast.propTypes = {
  id: PropTypes.number.isRequired,
  type: PropTypes.oneOf(["success", "info", "warning", "error"]),
  title: PropTypes.string.isRequired,
  message: PropTypes.string.isRequired,
  duration: PropTypes.number,
  closable: PropTypes.bool,
  onClose: PropTypes.func,
};

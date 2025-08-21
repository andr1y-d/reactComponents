import PropTypes from 'prop-types';
import './input.css';
import { useEffect, useState } from "react";

import { ReactComponent as CloseIcon } from '../../stories/assets/Input/closeIcon.svg';
import { ReactComponent as OpenPassword } from '../../stories/assets/Input/openEye.svg';
import { ReactComponent as ClosedPassword } from '../../stories/assets/Input/closedEye.svg';

export const Input = ({type = "text", ...props}) => {
  const [clearable, setClearable] = useState(false);
  const [data, setData] = useState('');
  const [isPassword, setIsPassword] = useState(type === "password");
  const [isVisible, setIsVisible] = useState(false);

  const togglePasswordVisibility = () => {
    setIsVisible((prev) => !prev);
  };

  useEffect(() => {
    setClearable(data.length > 0);
  }, [data]);

  return (
    <div className="container">
      <div className="inputContainer" {...props}>
        <input
          className="input"
          type={isPassword ? (isVisible ? "text" : "password") : type}
          onChange={(e) => setData(e.target.value)}
          value={data}
        />
      </div>

      <div className="toggleContainer">
        {clearable && (
          <div className="toggle" onClick={() => setData('')}>
            <CloseIcon />
          </div>
        )}

        {isPassword && (
          <div className="toggle" onClick={togglePasswordVisibility}>
            {isVisible ? <OpenPassword /> : <ClosedPassword />}
          </div>
        )}
      </div>
    </div>
  );
};

Input.propTypes = {
  type: PropTypes.string,
};

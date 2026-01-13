import React from "react";
import PropTypes from "prop-types";
import { StyledAvatar } from "./Avatar.styles";
import { tokens } from "./tokens";

export default function Avatar({ 
  src, 
  initials, 
  size = "md", 
  backgroundColor = tokens.colors.primary.main,
  ...props 
}) {
  return (
    <StyledAvatar 
      $size={size} 
      $backgroundColor={backgroundColor}
      {...props}
    >
      {src ? (
        <img src={src} alt="avatar" />
      ) : (
        <span className="initials">{initials}</span>
      )}
    </StyledAvatar>
  );
}

Avatar.propTypes = {
  src: PropTypes.string,
  initials: PropTypes.string,
  size: PropTypes.oneOf(["sm", "md", "lg"]),
  backgroundColor: PropTypes.string,
};

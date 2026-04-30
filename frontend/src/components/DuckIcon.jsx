import React from "react";
import { SvgIcon } from "@mui/material";

export default function DuckIcon(props) {
  return (
    <SvgIcon {...props} viewBox="0 0 24 24">
      {/* Outer Plate Rim */}
      <circle 
        cx="12" 
        cy="12" 
        r="10" 
        fill="white" 
        stroke="#CCCCCC" 
        strokeWidth="1" 
      />
      {/* Inner Plate Bowl */}
      <circle 
        cx="12" 
        cy="12" 
        r="7.5" 
        fill="#F0F0F0" 
        stroke="#DDDDDD" 
        strokeWidth="0.5" 
      />
      
      {/* Food Items */}
      {/* Main food pile (e.g., rice/pasta) - using the recipe accent color */}
      <circle 
        cx="11" 
        cy="11.5" 
        r="3.5" 
        fill="#e78310" 
      />
      
      {/* Protein/Vegetable side 1 */}
      <ellipse 
        cx="14.5" 
        cy="10.5" 
        rx="2.2" 
        ry="1.8" 
        fill="#BFBFBF" 
      />
      
      {/* Vegetable side 2 */}
      <circle 
        cx="13" 
        cy="14.5" 
        r="1.7" 
        fill="#A0A0A0" 
      />
    </SvgIcon>
  );
}
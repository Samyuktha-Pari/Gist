// GridItem.tsx
import React from 'react';
import { Grid, SxProps, Theme } from '@mui/material';

// Define the properties for the GridItem component.
type GridBreakpoints = boolean | number | 'auto';

interface GridItemProps {
  children?: React.ReactNode;
  xs?: GridBreakpoints;
  sm?: GridBreakpoints;
  md?: GridBreakpoints;
  lg?: GridBreakpoints;
  xl?: GridBreakpoints;
  sx?: SxProps<Theme>;
}

const GridItem: React.FC<GridItemProps> = ({ children, ...props }) => {
  const gridItemProps = {
    item: true,
    component: "div",
    ...props
  };

  return (
    <Grid {...gridItemProps}>
      {children}
    </Grid>
  );
};

export default GridItem;
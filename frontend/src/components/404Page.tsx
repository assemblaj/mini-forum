import {type FC} from 'react'
import Box from '@mui/material/Box';
import { Typography } from '@mui/material';

export default function PageNotFound() {
      return ( 
        <>
        <Box sx={{   width: 800, height: 800}} style={{ background: "rgb(255, 255, 255)", color: "rgb(0,0,0)" }}>
            <Box sx = {{ py: 21 }}>
            <Typography variant="h2"> 404 Error </Typography>

             Oops! The page you are looking for does not exist. 
             </Box>
        </Box>
        </>
      )
};
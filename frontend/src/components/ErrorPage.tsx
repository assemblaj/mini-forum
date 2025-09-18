import {type FC} from 'react'
import Box from '@mui/material/Box';
import { Typography } from '@mui/material';
import {type  ErrorDetail } from '../types'

interface ErrorPageProps {
    error: ErrorDetail
}

export const ErrorPage: FC<ErrorPageProps> = ({ error }) => { 
      return ( 
        <>
        <Box sx={{   width: 800, height: 800}} style={{ background: "rgb(255, 255, 255)", color: "rgb(0,0,0)" }}>
            <Box sx = {{ py: 21 }}>
            <Typography variant="h2"> {error.desc} </Typography>
                { error.message }
             </Box>
        </Box>
        </>
      )
};
import { type Post } from '../../../shared/forum_types.ts';
import {type FC, Fragment} from 'react'
import Box from '@mui/material/Box';
import { Typography, Divider } from '@mui/material';
import Paper from '@mui/material/Paper';

interface PostDisplayProps {
    post: Post
    total_comments: number
}

export const PostDisplay: FC<PostDisplayProps> = ({ post, total_comments }) => { 
    const dateObject = new Date(post.created_at); 
    const date = dateObject.toLocaleString('en-US', 
            {month: 'short', day: 'numeric', year: 'numeric'})
    const time = dateObject.toLocaleTimeString('en-US',
        {hour: '2-digit', minute: '2-digit'});

    return (
        <Paper
            // sx = {{
            //     borderColor: 'primary.main',
            //     borderRadius: 1.5, 
            //     border: .5, 
            // }}
            elevation={5}
        >
            <Typography variant="h5" sx = {{ pt: 1, px: 1 }}>
                { post.author }
            </Typography>

            <Typography sx= {{ p: 1}}>
                { post.content }
            </Typography>

            <Divider variant="middle" component="div"  /> 
            <Box
                sx = {{
                    height: 40
                }}
            >
            <Typography sx = {{ p: 1, float: 'left' }}>
                { `${total_comments} comments`}
            </Typography>

            <Typography sx = {{ p: 1, float: 'right' }}>
                { `${date} at ${time}`}
            </Typography>   
            </Box>
        </Paper>
    );
}
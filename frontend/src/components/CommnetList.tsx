import {type FC, Fragment} from 'react'
import  {
  List, 
  ListItem, 
  ListItemText, 
  Typography,
  Divider
} from '@mui/material'; 
import Paper from '@mui/material/Paper';
import { type Comment } from '../../../shared/forum_types.ts';
import Box from '@mui/material/Box';

interface CommentListProps {
    comments: Comment[]
}

function getDateString(created_at:string ): string  {
    const dateObject = new Date(created_at); 
    const date = dateObject.toLocaleString('en-US', 
            {month: 'short', day: 'numeric', year: 'numeric'})
    const time = dateObject.toLocaleTimeString('en-US',
        {hour: '2-digit', minute: '2-digit'});
    return  `${date} at ${time}`
}

export const CommentList: FC<CommentListProps> = ({  comments }) => { 
    const hasComments = comments.length > 0; 
    console.log(comments)
    return (
        <>
        { hasComments &&
            <Paper
            elevation={5}   
            sx = {{
                mt: 2, 
                maxHeight: 350, 
                overflowY: 'auto'
            }}
            >

                <Divider variant="fullWidth" component="div"  /> 

                <List sx={{ bgcolor: 'background.paper' }}>
                    { comments .map((comment, index) => (
                    <>
                                    <ListItem key={`comment_${index}`} alignItems="flex-start">
                                <ListItemText style={{ color: "rgb(0,0,0)" }}
                                    primary={comment.author}
                                    secondary={<Fragment>
                                        <Typography
                                            component="span"
                                            variant="body2"
                                            sx={{ color: 'text.primary', display: 'inline' }}
                                        >
                                            {comment.content}
                                        </Typography>
                                                <Divider variant="middle" component="div"  /> 

                                    <Typography sx = {{ p: .3, display: 'flex', justifyContent: 'flex-end'  }}>
                                        {  getDateString(comment.created_at) }
                                    </Typography>
                                    </Fragment>} />
                        </ListItem>
                        <Divider variant="fullWidth" component="li" />
                    </>   
                    ))}

                </List>
            </Paper> 
        }
    </> 
    ); 
};
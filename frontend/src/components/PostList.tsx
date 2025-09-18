import {type FC, Fragment} from 'react'
import  {
  List, 
  ListItem, 
  ListItemText, 
  Typography,
  Divider
} from '@mui/material'; 
import Box from '@mui/material/Box';
import {   Link  } from 'react-router-dom';
import { useReducer, useEffect } from 'react'

import { postListReducer, postListInitialState } from '../reducer';
import { getPostList } from '../api.ts';
import { ErrorPage } from './ErrorPage.tsx';
import CircularProgress from '@mui/material/CircularProgress';
import type { PostListState } from '../types.tsx';

function stateEqual(obj1: PostListState, obj2: PostListState): boolean  {
    if (obj1.loading === obj2.loading) {
        if ((obj1.error?.message === obj2.error?.message) &&
             (obj1.error?.status == obj2.error?.status)) 
        {
            return  obj1.posts.length === obj2.posts.length 
        }
    }
    return false; 
}

export const PostList = () => { 
    const [currentState, dispatch] = useReducer(postListReducer, postListInitialState); 

    useEffect(() => {
        getPostList(dispatch)
    }, []);

    let hasPostSummaries = currentState.posts.length > 0; 
    if (currentState.error) {
        const status = currentState.error.status;
        const message = currentState.error.message;
        console.log(currentState)
        if (status === 500) { // HTTP 500 Invernal Server Error 
            return (
                <ErrorPage error= {{desc: "Internal Server Error", message: message  }} />
            )
        }
    }
    const noPosts = !currentState.loading && (stateEqual(currentState, postListInitialState))
    return (
        <>
        { hasPostSummaries &&
            <List sx={{ width: 800, height:800, bgcolor: 'background.paper' }}>
            { currentState.posts.map((postSummary, index) => (

            <><ListItem key={`post_${postSummary.id}`} alignItems="flex-start"
                component={Link} to={ `/post/${postSummary.id}`}
                sx = {{
                    '&:hover': {
                        backgroundColor: 'rgb(247, 245, 240)', 
                        color: 'white', 
                    },         
                }}
                >
                    <ListItemText style={{ color: "rgb(0,0,0)" }}
                        primary={postSummary.title}                        
                        secondary={<Fragment>
                            <Typography
                                component="span"
                                variant="body2"
                                sx={{ color: 'text.primary', display: 'inline' }}
                            >
                                {postSummary.author}
                            </Typography>
                            <div style={{ float: "right" }}>
                                {`${postSummary.comment_count} Posts`}
                            </div>
                        </Fragment>} />
                </ListItem><Divider variant="fullWidth" component="li" /></>   
                    ))}
            </List>
        }
        
        { noPosts &&
            <Box sx={{   width: 800, height: 800}} style={{ background: "rgb(255, 255, 255)", color: "rgb(0,0,0)" }}>
                <Box sx = {{ py: 21 }}>
                <Typography variant="h2"> No Posts </Typography>
                There are no posts to see 
                </Box>
            </Box>
        }

        { currentState.loading && 
             <Box sx={{   width: 800, height: 800}} style={{ background: "rgb(255, 255, 255)", color: "rgb(0,0,0)" }}>
                  <CircularProgress color="primary" size="150px" />
            </Box>
        }
        </> 
    );
};
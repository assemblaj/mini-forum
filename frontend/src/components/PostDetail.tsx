import {type FC} from 'react'
import Box from '@mui/material/Box';
import {useParams} from 'react-router-dom'
import PageNotFound from './404Page';
import { PostDisplay } from './PostDosplay.tsx';
import { type PostDetail as Detail, type PostSummary } from '../../../shared/forum_types.ts';
import {CommentForm} from './CommentForm.tsx';
import { CommentList } from './CommnetList.tsx';
import { Typography, Divider } from '@mui/material';
import { useReducer, useState, useEffect } from 'react'
import { postDetailReducer, postDetailInitialState } from '../reducer';
import { getPostDetail } from '../api.ts';
import CircularProgress from '@mui/material/CircularProgress';
import { validatePostId } from '../utils.ts';
interface PostDetailProps {

}



export const PostDetail: FC<PostDetailProps> = ({  }) => { 
    const params = useParams()
    const [currentState, dispatch] = useReducer(postDetailReducer, postDetailInitialState); 
    console.log("i'm here")
    let idAsNumber = validatePostId(params.id)
    console.log(params.id)

    if (idAsNumber) {
        useEffect(() => {
            getPostDetail(idAsNumber, dispatch)
        }, []);  
    } else {
        return ( <PageNotFound/>);
    }

    if ((!currentState.post && !currentState.loading) && 
        (currentState !== postDetailInitialState)) 
    {
        return ( <PageNotFound/>);
    }

    let detail = currentState.post 

    return (
        <>
        <Box 
            sx={{
               textAlign: "left", 
               width: 800,
               height: 800, 
               py: 1, 
               px: 4, 
            }}
            style={{ 
                background: "rgb(255, 255, 255)", 
                color: "rgb(0,0,0)",
            }}             
        >
        { (detail === null ) ? (
            <CircularProgress color="secondary" size="150px" />
        ) : (
            <>
            <PostDisplay post={detail.post} total_comments={detail.comments.length}/>
            <Typography variant="h5" sx = {{ py: 1, px: 1, textAlign: "center" }}>
                Comments 
            </Typography>
            <Divider variant="middle" component="div" />

            <CommentForm post_id={idAsNumber}/> 
            <CommentList comments={detail.comments} /> 
            </>
        )}

        </Box>
        </>
    );
};
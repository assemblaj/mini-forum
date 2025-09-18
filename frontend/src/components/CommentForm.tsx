import {type FC} from 'react'
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import OutlinedInput from '@mui/material/OutlinedInput';
import TextField from '@mui/material/TextField';
import { useState } from 'react'
import { validatePostId } from '../utils.ts';
import {useParams} from 'react-router-dom';
import { useReducer,useEffect } from 'react'
import { commentFormReducer, commentFormInitalState } from '../reducer';
import { useNavigate } from 'react-router-dom';

import type { CommentFormData } from '../../../shared/forum_types.ts';
import { postComment } from '../api.ts';

interface CommentFormProps {
    post_id: number
}

export const CommentForm: FC<CommentFormProps> = ({ post_id }) => { 
    const [currentState, dispatch] = useReducer(commentFormReducer, commentFormInitalState); 
    
    const params = useParams()

    const [author, setAuthor] = useState('');
    const [content, setContent] = useState('');

    const navigate = useNavigate();
    
    useEffect(() => {
        if (currentState.created_data) {
            console.log("created data");
            console.log(currentState.created_data);
            if (currentState.created_data !== null) {
                console.log("/post/"+ currentState.created_data.post_id);
                setAuthor('')
                setContent('')
                navigate('/post/' + currentState.created_data.post_id);
            }
        }
    }, [currentState.created_data, navigate]);
    
    const handleSubmit = (event: any) => {
      event.preventDefault(); 
      const formData:CommentFormData = {
        author, content, post_id
      }
      postComment(formData, dispatch)
    };
    return (
        <Box
            sx = {{
            }}
            component="form"
            id="comment-form"
            autoComplete="off"
            onSubmit={handleSubmit}
        >
            <Box sx = {{ py: 2 }}>
                <FormControl>
                    <InputLabel htmlFor="author-component">Author</InputLabel>
                    <OutlinedInput
                    id="author-component"
                    label="Author"
                    required 
                    value = {author}
                    onChange={(e) => setAuthor(e.target.value)}
                    />
                </FormControl>
            </Box>             
            <Box>
                <FormControl fullWidth>
                        <TextField
                        id="content-component"
                        label="Comment"
                        fullWidth
                        required 
                        multiline
                        rows={5}
                        value = {content}
                        onChange={(e) => setContent(e.target.value)}
                        />
                </FormControl>       
            </Box>
        </Box>

    ); 
}